function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("Wait...");
  await delay(2000);
  console.log("Done after 2s");
}

run();
