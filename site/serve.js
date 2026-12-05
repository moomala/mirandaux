// Tiny static server for local preview: node serve.js  ->  http://localhost:5173
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png" };
http.createServer((q, r) => {
  const p = path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!p.startsWith(root)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); return r.end("not found"); } r.writeHead(200, { "Content-Type": (T[path.extname(p)] || "application/octet-stream") + "; charset=utf-8" }); r.end(b); });
}).listen(5173, "127.0.0.1");
