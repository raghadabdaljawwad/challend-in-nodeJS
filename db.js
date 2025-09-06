const { MongoClient } = require("mongodb");

const db_name = "Application";
const db_url = `mongodb://127.0.0.1:27017/${db_name}`;
let db_connection;

const connectToDB = async (callback) => {
  try {
    const client = await MongoClient.connect(db_url);
    db_connection = client.db();
    console.log("✅ Connected to MongoDB:", db_name);
    return callback();
  } catch (error) {
    console.error("❌ CONNECTION ERROR:", error);
    return callback(error);
  }
};

const getDB = () => db_connection;

module.exports = { connectToDB, getDB };
