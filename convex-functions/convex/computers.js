import { mutation, query } from "./_generated/server";

// Register a computer as available
export const makeComputeAvailable = mutation(async ({ db }, { host_id, os, ram, python_version, arch, os_version, available_till }) => {
    // Check if this host already exists to update it, or create new
    const existing = await db.query("computers")
        .filter(q => q.eq(q.field("host_id"), host_id))
        .first();

    if (existing) {
        await db.patch(existing._id, {
            os,
            ram,
            python_version,
            arch,
            os_version,
            available_till,
            status: "available",
            last_seen: Date.now()
        });
        return existing._id;
    } else {
        const id = await db.insert("computers", {
            host_id,
            os,
            ram,
            python_version,
            arch,
            os_version,
            available_till,
            status: "available",
            last_seen: Date.now()
        });
        return id;
    }
});

// Get all available computers
export const getAvailableComputers = query(async ({ db }) => {
    // In a real app, you might filter by status="available" and check timestamps
    return await db.query("computers").collect();
});
