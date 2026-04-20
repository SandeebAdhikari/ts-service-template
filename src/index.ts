import express from "express";
import { listUserNames } from "./controllers/userController";

const app = express();

app.get("/users", async (req, res) => {
  try {
    const result = await listUserNames();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
