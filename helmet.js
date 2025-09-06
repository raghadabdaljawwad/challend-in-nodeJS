import express from "express";
import helmet from "helmet";

const app = express();
app.use(helmet());

app.get("/", (req, res) => res.send("OK"));

app.listen(3000, () => console.log("server on 3000"));
