import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const schema = z.object({
  PORT: z.string().default("3000"),
  DB_URL: z.string().url()
});

const parsed = schema.parse(process.env);
export default parsed;
