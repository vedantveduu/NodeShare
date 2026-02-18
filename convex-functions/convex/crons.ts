import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
    "cleanup stale compute nodes",
    { minutes: 1 }, // Run every minute
    internal.cleanup.default
);

export default crons;
