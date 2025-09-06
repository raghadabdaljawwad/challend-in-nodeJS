import mongoose from "mongoose";
import { User } from "./mongoose_schema.js";

await mongoose.connect("mongodb://localhost:27017/app");

let u = await User.create({ email: "a@example.com" });


u = await User.findOne({ email: "a@example.com" });


u = await User.findOneAndUpdate({ email: "a@example.com" }, { email: "b@example.com" }, { new: true });

await User.deleteOne({ email: "b@example.com" });

console.log("CRUD done");
