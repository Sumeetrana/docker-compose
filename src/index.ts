import { PrismaClient } from "@prisma/client";
import express from "express";

const client = new PrismaClient();
const app = express();

app.use(express.json());

app.get("/", async (req, res) => {
  const users = await client.user.findMany();
  res.send({ users });
});

app.post("/", async (req, res) => {
  await client.user.create({
    data: {
      username: req.body.username,
      password: req.body.password,
    },
  });
  res.json({ message: "Data received" });
});

app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});
