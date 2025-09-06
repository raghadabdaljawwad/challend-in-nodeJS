import { parentPort, workerData } from "worker_threads";

parentPort.postMessage("Hello from worker via MessageChannel");
