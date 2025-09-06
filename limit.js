import express from "express";
const app = express();

app.use(express.json({ limit: "100kb" }));

app.post("/data", (req, res) => res.json(req.body));

app.listen(3000);
