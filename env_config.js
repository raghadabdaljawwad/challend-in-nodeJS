import dotenv from "dotenv";
dotenv.config();

const NODE_ENV = process.env.NODE_ENV;
if (!["dev","test","prod"].includes(NODE_ENV)) {
  throw new Error("NODE_ENV must be dev/test/prod");
}

console.log("Environment:", NODE_ENV);
