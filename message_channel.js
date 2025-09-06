import { Worker, MessageChannel } from "worker_threads";

const { port1, port2 } = new MessageChannel();
const worker = new Worker("./worker_port.js", { workerData: null, transferList: [port2] });

port1.on("message", msg => console.log("From worker:", msg));
