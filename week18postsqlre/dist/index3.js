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
    const city = req.body.city;
    const country = req.body.country;
    const street = req.body.street;
    const pincode = req.body.pincode;
    try {
        const insertquery = `INSERT INTO userdata (username, email, password) VALUES ($1, $2, $3) RETURNING id`;
        const addressInsertQuery = `INSERT INTO addresses(city, country, street, pincode, user_id) VALUES ($1, $2, $3, $4, $5)`;
        await pgClient.query("BEGIN;");
        const response = await pgClient.query(insertquery, [username, email, password]);
        const userId = response.rows[0].id;
        console.log("User Insert:", response.rows);
        const addressInsertResponse = await pgClient.query(addressInsertQuery, [city, country, street, pincode, userId]);
        console.log("Address Insert:", addressInsertResponse.rowCount);
        await pgClient.query("COMMIT;");
        res.json({ message: "you have signed up" });
    }
    catch (e) {
        await pgClient.query("ROLLBACK;");
        console.error(e);
        res.json({ message: "error while signing up" });
    }
});
app.get("/metadata", async (req, res) => {
    const id = req.query.id;
    const query1 = `SELECT username, email, id FROM userdata WHERE id = $1`;
    const response1 = await pgClient.query(query1, [id]);
    const query2 = `SELECT * FROM addresses WHERE user_id = $1`;
    const response2 = await pgClient.query(query2, [id]);
    res.json({
        user: response1.rows[0],
        address: response2.rows[0]
    });
});
app.get("/better-metadata", async (req, res) => {
    const id = req.query.id;
    const query = `SELECT 
    userdata.id,
    userdata.username,
    addresses.city,
    addresses.country,
    addresses.street,
    addresses.pincode
FROM userdata
JOIN addresses ON userdata.id = addresses.user_id
WHERE userdata.id = $1;`;
    const response = await pgClient.query(query, [id]);
    res.json({
        response: response.rows
    });
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=index3.js.map