import { PrismaClient } from "@prisma/client";
import express from "express";
const client = new PrismaClient();
const app = express();
app.get("/users", async (req, res) => {
    const users = await client.user.findMany();
    res.json({
        users
    });
});
app.get("/todos/:id", async (req, res) => {
    const id = req.params.id;
    const user = await client.user.findFirst({
        where: {
            id: Number(id)
        },
        select: {
            todos: true,
            username: true,
            password: true,
        }
    });
    res.json({
        user
    });
});
app.listen(3000);
// ORM
async function getUser() {
    const user = await client.user.findFirst({
        where: {
            id: 1
        },
        include: {
            todos: true // ✅ must match relation field in schema
        }
    });
    console.log(user);
}
getUser();
//# sourceMappingURL=index.js.map