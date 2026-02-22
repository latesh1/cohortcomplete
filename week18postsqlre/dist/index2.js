import express from "express";
import { Client } from "pg";
const app = express();
app.use(express.json());
const pgClient = new Client("postgresql://neondb_owner:npg_3rc0ZDPShnBf@ep-small-queen-adwgcjwk-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
pgClient.connect();
app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;
    try {
        const insertquery = `INSERT INTO users(username, email, password) VALUES ($1, $2, $3)`;
        const response = await pgClient.query(insertquery, [username, email, password]);
        res.json({
            message: "you have signed up"
        });
    }
    catch (e) {
        res.json({
            message: "error while signing up"
        });
    }
}); // <-- close app.post
// Listen outside route
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=index2.js.map