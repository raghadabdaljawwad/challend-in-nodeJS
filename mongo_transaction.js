import mongoose from "mongoose";

const testSchema = new mongoose.Schema({ name: String });
const Test = mongoose.model("Test", testSchema);

async function run() {
  await mongoose.connect("mongodb://localhost:27017/app");
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await Test.create([{ name: "A" }, { name: "B" }], { session });
    await session.commitTransaction();
    console.log("Transaction committed");
  } catch (err) {
    await session.abortTransaction();
    console.log("Transaction aborted", err);
  } finally {
    session.endSession();
  }
}

run();
