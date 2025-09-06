import { spawn } from "child_process";

const child = spawn("node", ["-v"]);

child.stdout.on("data", data => process.stdout.write(data));
child.stderr.on("data", data => process.stderr.write(data));
child.on("close", code => console.log("Child exited with", code));
