import fs from "fs";
import csv from "csv-parser";

fs.createReadStream("data.csv")
  .pipe(csv())
  .on("data", row => console.log(JSON.stringify(row)));
