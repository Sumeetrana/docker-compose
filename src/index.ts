import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/", (req, res) => {
  res.json({ message: "Data received" });
});

app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});
