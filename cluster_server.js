import cluster from "cluster";
import http from "http";
import os from "os";

if (cluster.isPrimary) {
  const cpus = os.cpus().length;
  console.log(`Primary PID ${process.pid}`);
  for (let i = 0; i < cpus; i++) cluster.fork();

  cluster.on("exit", (worker) => console.log(`Worker ${worker.process.pid} exited`));
} else {
  http.createServer((req, res) => res.end("Hello from worker " + process.pid))
    .listen(3000);
  console.log(`Worker PID ${process.pid}`);
}
