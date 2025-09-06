import fs from 'fs';

console.time("readFile");
fs.readFile("large.bin", () => {
  console.timeEnd("readFile");
});
