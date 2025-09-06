import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "https://app.example.com"
}));

app.get("/", (req, res) => res.send("CORS enabled"));

app.listen(3000);
