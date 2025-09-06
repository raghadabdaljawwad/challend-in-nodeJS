import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

userSchema.index({ email: 1, createdAt: -1 });

export const User = mongoose.model("User", userSchema);
