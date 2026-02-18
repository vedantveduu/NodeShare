from convex import ConvexClient
import argparse
import platform
import psutil
from datetime import datetime, timedelta
import time 
import docker
import os
import shutil
import getpass

parser = argparse.ArgumentParser(prog= "CommuniPute", description="Client to run program on your system")
parser.add_argument('-m', '--memory', type=float, help='Amount of memory (in MB) to make available')
parser.add_argument('-u', '--username', type=str, required=True, help='Username (if you don\'t have one, register at ____)')
parser.add_argument('-t', '--available-time', type=int, required=True, help='Available time in minutes')

args = parser.parse_args()

# Get system info
if args.memory == None:
    ram = str(round(psutil.virtual_memory().total / (1024.0 **3)))+" GB"
else:
    ram = str(args.memory) + " GB"
arch = platform.machine()
op_system = platform.system()
proc = platform.processor()
if op_system == 'Darwin':
    # MacOS 
    version = platform.mac_ver()[0]
else: 
    version = platform.release()
# Get end time of availability
now = datetime.now()
available_till = now + timedelta(minutes= args.available_time)
    

# Connect to convex
cloud_address = "https://elated-turtle-811.convex.cloud" 
client = ConvexClient(cloud_address)


print("Connected to convex client successfully")

# Setup docker client
docker_client = docker.from_env()

# authenticate and get client id 
def get_client_id(username, password):
    # do something with auth
    user = client.query('login', {'username': username, 'password': password})
    if user:
        return user['_id']
    else:
        raise Exception("Login failed")

try: 
    p = getpass.getpass()
except Exception as error:
    print('Error:', error)

host_id = get_client_id(args.username, p)

# send availability information
# send availability information
def register_host():
    client.mutation('makeComputeAvailable', {
        'host_id': host_id,
        'operating_system': op_system,
        'ram_available': ram,
        'runtime_available': 'Python 3.10',
        'cpu_arch_type': arch,
        'os_version_info': version,
        'end_available_time': str(available_till)
    })
    print("Host registered successfully.")

register_host()

# handle receipt of function
import uuid

IMAGE_NAME = 'tree-hacks-img'

def handle_request(request): 
    # Use unique folder to avoid collisions/locks
    random_suffix = uuid.uuid4().hex[:8]
    temp_folder = f"temp_{random_suffix}"
    
    os.mkdir(temp_folder)
    
    try: 
        shutil.copyfile('dockerfiles/Dockerfile', f'{temp_folder}/Dockerfile')
        code = request['code']                      # plaintext code 
        requirements = request['requirements']      # python library dependencies
        with open(f"{temp_folder}/requirements.txt", "x") as f:
            f.writelines(requirements)
        with open(f"{temp_folder}/code.py", "x") as f:
            f.write(code) 
        
        docker_client.images.build(path=f"./{temp_folder}", tag=IMAGE_NAME)
        output = docker_client.containers.run(IMAGE_NAME, remove=True, stderr=True)
        return output.decode()
    finally:
        # cleanup
        try:
            docker_client.images.remove(IMAGE_NAME)
        except:
            pass
        try:
            shutil.rmtree(temp_folder)
        except Exception as e:
            print(f"Warning: Could not delete temp folder {temp_folder}: {e}")
    
    
# begin loop
last_heartbeat = 0
HEARTBEAT_INTERVAL = 10 # seconds

while True: 
    # Send heartbeat if interval has passed
    if time.time() - last_heartbeat > HEARTBEAT_INTERVAL:
        try:
            # Heartbeat returns True if host exists, False if not
            is_alive = client.mutation('heartbeat', {'host_id': host_id})
            if not is_alive:
                print("Heartbeat failed (cleanup). Re-registering host...")
                register_host()
            
            last_heartbeat = time.time()
        except Exception as e:
            print(f"Failed to send heartbeat: {e}")

    try:
        request = client.query('getJobForHost', {'host_id': host_id})
        if request != None: 
            client.mutation('markHostInUse', {'host_id': host_id})
            output = handle_request(request)
            # Update request and mark machine back to free state
            client.mutation('markRequestComplete', {'request_id': request['_id'], 'host_id': host_id, 'output': output})
    except Exception as e:
        print(f"Error in job loop: {e}")

    time.sleep(1)