import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  status: String,
  total: Number
});

const Order = mongoose.model("Order", orderSchema);

async function run() {
  await mongoose.connect("mongodb://localhost:27017/app");
  const result = await Order.aggregate([
    { $group: { _id: "$status", totalAmount: { $sum: "$total" } } }
  ]);
  console.log(result);
}

run();
