import express from "express";
import xss from "xss";

const app = express();

app.get("/echo", (req, res) => {
  const name = xss(req.query.name || "");
  res.send(`Hello ${name}`);
});

app.listen(3000);
