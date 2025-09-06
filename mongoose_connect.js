import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/app")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));
