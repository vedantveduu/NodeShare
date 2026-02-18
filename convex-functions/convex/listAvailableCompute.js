import { query } from "./_generated/server";

export default query(async ({ db }) => {
    // Get all database entries that are not in progress (available to requesting client)
    const now = Date.now();
    const TIMEOUT_MS = 60000; // 60 seconds timeout

    const all_nodes = await db.query("available_compute_request")
        .filter(q => q.eq(q.field("in_progress_flag"), false))
        .collect();

    // Filter out nodes that haven't sent a heartbeat recently
    return all_nodes.filter(node => {
        // If last_seen is missing (old nodes), we might want to hide them or reset them.
        // Let's assume missing = old.
        if (!node.last_seen) return false;
        return (now - node.last_seen) < TIMEOUT_MS;
    });
});
