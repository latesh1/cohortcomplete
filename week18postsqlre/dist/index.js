import { Client } from "pg";
const pgClient = new Client("postgresql://neondb_owner:npg_3rc0ZDPShnBf@ep-small-queen-adwgcjwk-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
// const pgClient2 = new Client({
//     user:"neondb_owner",
//     password:"npg_3rc0ZDPShnBf",
//     port:5432,
//     host:"ep-small-queen-adwgcjwk-pooler.c-2.us-east-1.aws.neon.tech",
//     database:"neondb"
// })
async function main() {
    await pgClient.connect();
    //  const response = await pgClient.query("SELECT * FROM users;")
    const response = await pgClient.query("UPDATE users SET username='hakirat' WHERE id =1");
    console.log(response.rows);
}
main();
//# sourceMappingURL=index.js.map