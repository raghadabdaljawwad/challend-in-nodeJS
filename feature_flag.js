import express from "express";
const app = express();

app.get("/home", (req, res) => {
  if (process.env.FEATURE_NEW_HOME === "true") {
    res.send("New Home Page");
  } else {
    res.send("Old Home Page");
  }
});

app.listen(3000);
