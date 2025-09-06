import express from "express";
const app = express();

const ipMap = new Map();
const LIMIT = 60;
const WINDOW = 60 * 1000; 

app.use((req, res, next) => {
  const now = Date.now();
  const ip = req.ip;
  const data = ipMap.get(ip) || { count: 0, start: now };
  
  if (now - data.start > WINDOW) {
    data.count = 1;
    data.start = now;
  } else {
    data.count++;
  }

  ipMap.set(ip, data);

  if (data.count > LIMIT) return res.status(429).send("Too many requests");
  next();
});

app.get("/", (req, res) => res.send("OK"));
app.listen(3000);
