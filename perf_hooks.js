import { performance } from "perf_hooks";

performance.mark("start");

setTimeout(() => {
  performance.mark("end");
  performance.measure("myOperation", "start", "end");
  const [measure] = performance.getEntriesByName("myOperation");
  console.log("Duration:", measure.duration, "ms");
}, 500);
