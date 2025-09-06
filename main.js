import { Worker } from "worker_threads";

const worker = new Worker("./fib_worker.js");
worker.on("message", msg => console.log("Fib result:", msg));
worker.postMessage(40); 
