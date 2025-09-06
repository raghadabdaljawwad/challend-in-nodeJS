import http from "http";

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/sum") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const { a, b } = JSON.parse(body);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ sum: a + b }));
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(3000);
