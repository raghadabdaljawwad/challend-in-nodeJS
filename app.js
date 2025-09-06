const { connectToDB, getDB } = require("./db");

connectToDB(async (err) => {
  if (err) {
    return console.error("DB Connection Failed:", err);
  }

  const db = getDB();
  const users = db.collection("users");

  try {
 
    const insertResult = await users.insertOne({ name: "Raghad", age: 22 });
    console.log("✅ User Inserted:", insertResult.insertedId);

  } catch (error) {
    console.error("❌ Error:", error);
  }
});

const args = process.argv.slice(2);
console.log("Hello-" + args.join("-"));

