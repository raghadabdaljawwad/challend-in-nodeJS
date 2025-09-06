import fs from "fs";


const dataSync = fs.readFileSync("data.txt");
console.log("Sync bytes:", dataSync.length);


fs.readFile("data.txt", (err, data) => {
  if (err) throw err;
  console.log("Async bytes:", data.length);
});
