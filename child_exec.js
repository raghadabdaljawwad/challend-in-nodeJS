import { exec } from "child_process";

exec("ls -la", (err, stdout, stderr) => {
  if (err) throw err;
  console.log("stdout length:", stdout.length);
});
