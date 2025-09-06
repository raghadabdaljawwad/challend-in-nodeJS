import express from "express";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser("secret123"));

app.get("/set", (req, res) => {
  res.cookie("sid", "12345", { signed: true });
  res.send("Cookie set");
});

app.get("/read", (req, res) => {
  res.send("Signed cookie: " + req.signedCookies.sid);
});

app.listen(3000);
