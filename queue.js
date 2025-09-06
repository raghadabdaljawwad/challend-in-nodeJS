import { Queue, Worker } from "bullmq";

const emailQueue = new Queue("email");


await emailQueue.add("send", { to: "user@test.com" });


new Worker("email", async job => {
  console.log("Sending email to", job.data.to);
}, { concurrency: 5 });
