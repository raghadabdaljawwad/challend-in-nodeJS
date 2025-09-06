import fs from "fs";

const readable = fs.createReadStream("big.txt");
const writable = fs.createWriteStream("copy.txt");

function pipeManual(readable, writable) {
  readable.on("data", chunk => {
    if (!writable.write(chunk)) {
      readable.pause();
      writable.once("drain", () => readable.resume());
    }
  });

  readable.on("end", () => writable.end());
}

pipeManual(readable, writable);
