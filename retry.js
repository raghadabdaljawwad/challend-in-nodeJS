async function retry(fn, times) {
  let lastErr;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}


let counter = 0;
async function failSometimes() {
  counter++;
  if (counter < 3) throw new Error("Try again");
  return "Success";
}

retry(failSometimes, 5).then(console.log).catch(console.error);
