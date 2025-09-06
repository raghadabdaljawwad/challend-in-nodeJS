import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());
const SECRET = "mysecret";

app.post("/login", (req, res) => {
  const { userId, password } = req.body;

  if (userId === 1 && password === "pass") {
    const token = jwt.sign({ userId }, SECRET, { algorithm: "HS256" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(3000);
