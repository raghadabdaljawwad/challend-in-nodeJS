import { writeFile } from "fs/promises";

const obj = { ok: true };
await writeFile("result.json", JSON.stringify(obj));
