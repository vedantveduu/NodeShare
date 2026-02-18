NodeShare
NodeShare is a peer-to-peer distributed compute marketplace built during a 24-hour hackathon. It enables users to monetize their idle CPU/GPU resources, while clients can remotely access affordable computing power for resource-intensive workloads such as AI training, rendering, simulations, and large-scale data processing.

Overview
High-performance computing resources are often expensive and underutilized. Many users require temporary compute capacity, while others have idle hardware that remains unused.
NodeShare connects these two groups through a secure, containerized execution model that allows remote task execution in an isolated environment.

Core Functionality
Hosts install a lightweight compute agent.
Clients submit compute-intensive workloads through a web interface.
Tasks are executed inside Docker containers to ensure isolation and security.
Backend logic coordinates task dispatch and execution.
The system is designed to support resource-based compensation for hosts.

System Architecture

Client (Web Interface)
→ Frontend (Node.js)
→ Backend (Convex Functions)
→ Task Dispatcher
→ Host Agent (Python CLI)
→ Dockerized Execution Environment

Tech Stack

Frontend
Node.js
Backend
Convex (real-time backend functions)
Node.js

Host Agent
Python

Infrastructure
Docker for containerized execution

Project Structure
frontend/
Web interface for clients and hosts
python-cli/
Host-side compute agent
convex-functions/
Backend logic and database operations
