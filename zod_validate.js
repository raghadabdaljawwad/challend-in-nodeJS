import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const schema = z.object({
  email: z.string().email(),
  age: z.number().min(18)
});

app.post("/user", (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());
  res.json(parsed.data);
});

app.listen(3000);
