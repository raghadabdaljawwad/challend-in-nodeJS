import express from "express";
import path from "path";

const app = express();
app.use("/static", express.static(path.resolve("./public")));

app.listen(3000);
