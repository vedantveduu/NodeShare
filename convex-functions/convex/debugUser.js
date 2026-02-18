import { query } from "./_generated/server";

export default query(async ({ db }) => {
    const users = await db.query("users").order("desc").take(5);

    return users.map(u => ({
        _id: u._id,
        username: u.username,
        password: u.password // <--- This is the key
    }));
});
