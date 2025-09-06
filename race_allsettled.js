import { readFile } from "fs/promises";

const p1 = readFile("a.txt");       
const p2 = readFile("missing.txt"); 


Promise.race([p1, p2])
  .then(data => console.log("Race success:", data.length))
  .catch(err => console.log("Race error:", err.message));


Promise.allSettled([p1, p2])
  .then(results => console.log("AllSettled:", results));
