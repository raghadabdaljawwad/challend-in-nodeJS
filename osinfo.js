import os from 'os';

console.log("Platform:", os.platform());
console.log("CPUs:", os.cpus().length);
console.log("Total Memory (MB):", (os.totalmem() / (1024 * 1024)).toFixed(2));
