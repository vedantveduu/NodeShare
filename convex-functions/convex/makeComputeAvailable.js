import { mutation } from "./_generated/server";

export default mutation(async ({ db }, { host_id, operating_system, ram_available, runtime_available, cpu_arch_type, os_version_info, end_available_time }) => {
    // By default, compute availability requests are false
    let in_progress_flag = false;
    // timestamp for heartbeat
    let last_seen = Date.now();

    const request = {
        host_id, operating_system, ram_available, runtime_available, cpu_arch_type,
        os_version_info, end_available_time, in_progress_flag, last_seen
    };

    // only one availability should exist per host
    const existing_availabilities = await db.query("available_compute_request")
        .filter(q => q.eq(q.field('host_id'), host_id))
        .collect();


    for (const entry of existing_availabilities) {
        await db.delete(entry._id);
    }

    await db.insert("available_compute_request", request);
});

