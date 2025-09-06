import Redis from "ioredis";
import express from "express";

const redis = new Redis();
const app = express();

app.use(async (req, res, next) => {
  const key = `rate:${req.ip}`;
  const tokens = await redis.get(key);
  if (!tokens) {
    await redis.set(key, 10, "EX", 10); 
    return next();
  }
  if (tokens > 0) {
    await redis.decr(key);
    return next();
  }
  res.status(429).send("Too Many Requests");
});

app.get("/", (req, res) => res.send("ok"));
app.listen(3000);
