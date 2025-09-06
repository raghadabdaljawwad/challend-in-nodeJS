import express from "express";
const app = express();

app.get("/sum", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.json({ sum: a + b });
});

app.listen(3001);
