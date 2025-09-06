import { readFile } from "fs/promises";

async function run() {
  try {
    const data = await readFile("a.txt");
    console.log(data.length);
  } catch (err) {
    console.error(err);
  }
}

run();
