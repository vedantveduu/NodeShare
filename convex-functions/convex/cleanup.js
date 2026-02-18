import { internalMutation } from "./_generated/server";

export default internalMutation(async ({ db }) => {
    const now = Date.now();
    const TIMEOUT_MS = 60000; // 60 seconds

    const all_nodes = await db.query("available_compute_request").collect();

    for (const node of all_nodes) {
        // If last_seen is missing or older than timeout, delete it
        if (!node.last_seen || (now - node.last_seen) > TIMEOUT_MS) {
            await db.delete(node._id);
        }
    }
});
