import fs from "fs";
import { createGzip } from "zlib";

const inp = fs.createReadStream("big.txt");
const out = fs.createWriteStream("big.txt.gz");

inp.pipe(createGzip()).pipe(out);
