import express from "express";

const app = express();

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  res.json({ id });
});

app.listen(3000);
