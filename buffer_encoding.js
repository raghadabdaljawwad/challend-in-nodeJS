const str = "Hello World";
const base64 = Buffer.from(str, "utf-8").toString("base64");
console.log("Base64:", base64);

const utf8 = Buffer.from(base64, "base64").toString("utf-8");
console.log("UTF-8:", utf8);
