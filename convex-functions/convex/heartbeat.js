import { mutation } from "./_generated/server";

export default mutation(async ({ db }, { host_id }) => {
    const existing_availabilities = await db.query("available_compute_request")
        .filter(q => q.eq(q.field('host_id'), host_id))
        .collect();

    if (existing_availabilities.length === 0) {
        return false;
    }

    for (const entry of existing_availabilities) {
        await db.patch(entry._id, { last_seen: Date.now() });
    }
    return true;
});
