const fs = require("fs");

fs.readFile("data.txt", () => {
  console.log("read done");
  setImmediate(() => console.log("afterread"));
});
