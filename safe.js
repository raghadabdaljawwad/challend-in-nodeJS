function safe(asyncFn) {
  return async function(...args) {
    try {
      const data = await asyncFn(...args);
      return [null, data];
    } catch (err) {
      return [err, null];
    }
  };
}


import { readFile } from "fs/promises";
const safeRead = safe(readFile);

(async () => {
  const [err, data] = await safeRead("a.txt");
  console.log(err, data?.length);
})();
