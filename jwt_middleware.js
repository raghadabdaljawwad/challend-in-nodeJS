import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());
const SECRET = "mysecret";

// JWT verify middleware
function verifyJWT(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).send("Unauthorized");
  const token = auth.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).send("Invalid token");
  }
}

app.get("/protected", verifyJWT, (req, res) => {
  res.send("Hello " + req.user.userId);
});

app.listen(3000);
