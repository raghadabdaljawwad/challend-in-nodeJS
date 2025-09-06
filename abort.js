import { setTimeout } from 'timers/promises';

const controller = new AbortController();

setTimeout(5000, "done", { signal: controller.signal })
  .then(console.log)
  .catch(err => console.log("Aborted:", err.message));

setTimeout(() => controller.abort(), 2000);
