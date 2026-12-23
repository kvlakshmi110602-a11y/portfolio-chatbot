// Zero-dependency Node.js REST API for the Portfolio Chatbot sample.
const http = require("http");
const fs = require("fs");
const path = require("path");
const bot = require("../lib/chatbot");

const store = bot.createStore();
const PORT = process.env.PORT || 3018;

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch { reject(new Error("bad-json")); }
    });
  });
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html" });
      return res.end(fs.readFileSync(path.join(__dirname, "../public/index.html")));
    }
    if (req.method === "GET" && url.pathname === "/api/health") return send(res, 200, { ok: true });
    if (req.method === "GET" && url.pathname === "/api/summary") return send(res, 200, bot.summary(store));
    if (req.method === "GET" && url.pathname === "/api/projects") return send(res, 200, { projects: bot.PROJECTS });
    if (req.method === "POST" && url.pathname === "/api/chat") {
      const r = bot.ask(store, await readBody(req));
      return send(res, r.ok ? 200 : r.status, r);
    }
    if (req.method === "POST" && url.pathname === "/api/feedback") {
      const r = bot.feedback(store, await readBody(req));
      return send(res, r.ok ? 200 : r.status, r);
    }
    return send(res, 404, { error: "Not found." });
  } catch (e) {
    if (e.message === "bad-json") return send(res, 400, { error: "Request body must be valid JSON." });
    return send(res, 500, { error: "Unexpected server error." });
  }
});
if (require.main === module) server.listen(PORT, () => console.log(`Portfolio Chatbot demo at http://localhost:${PORT}`));
module.exports = server;
