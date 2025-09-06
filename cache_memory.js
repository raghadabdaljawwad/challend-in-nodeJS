import express from "express";

const app = express();
let cache = null;
let cacheTime = 0;

app.get("/data", (req, res) => {
  const now = Date.now();
  if (cache && now - cacheTime < 5000) return res.json(cache);

  cache = { time: new Date(), value: Math.random() };
  cacheTime = now;
  res.json(cache);
});

app.listen(3000);
