import express from "express";
import mongoose from "mongoose";

const app = express();
const server = app.listen(3000, () => console.log("Server running"));

mongoose.connect("mongodb://localhost:27017/app").then(() => console.log("DB connected"));

process.on("SIGINT", async () => {
  console.log("Shutting down...");
  server.close(() => console.log("HTTP server closed"));
  await mongoose.connection.close();
  process.exit(0);
});
