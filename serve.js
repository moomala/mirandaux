// Tiny static server for local preview: node serve.js  ->  http://localhost:5173
// Serves site/ (what Cloudflare publishes) plus archive/ at /archive/ (local only, not deployed).
const http = require("http"), fs = require("fs"), path = require("path");
const site = path.join(__dirname, "site"), archive = path.join(__dirname, "archive");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html");
  const root = u.startsWith("/archive/") ? archive : site;
  const p = path.join(root, u.replace(/^\/archive/, ""));
  if (!p.startsWith(root)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, b) => {
    if (e) return fs.readFile(path.join(site, "404.html"), (e2, nf) => { r.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }); r.end(e2 ? "not found" : nf); });
    // no-cache: the browser rechecks every file, so an edit is never hidden behind a stale copy
    r.writeHead(200, { "Content-Type": (T[path.extname(p)] || "application/octet-stream") + "; charset=utf-8", "Cache-Control": "no-cache" }); r.end(b);
  });
}).listen(process.env.PORT || 5173, "127.0.0.1");
