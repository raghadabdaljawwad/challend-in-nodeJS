import fs from "fs";

const stream = fs.createReadStream("input.txt", "utf-8");
let lines = 0;
let leftover = "";

stream.on("data", chunk => {
  const parts = (leftover + chunk).split("\n");
  leftover = parts.pop();
  lines += parts.length;
});

stream.on("end", () => {
  if (leftover) lines++;
  console.log("Number of lines:", lines);
});
