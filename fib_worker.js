import { parentPort } from "worker_threads";

function fib(n) { return n < 2 ? n : fib(n-1)+fib(n-2); }

parentPort.on("message", n => parentPort.postMessage(fib(n)));
