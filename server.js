import http from "node:http";

http.createServer((req, res) => res.end("TEST tiny 1")).listen(process.env.PORT || 3000);
