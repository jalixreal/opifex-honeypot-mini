#!/usr/bin/env node
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.argv[2]) || 8088;
const LOG_FILE = path.join(process.cwd(), "honeypot_logs.jsonl");
const SUSPICIOUS = /(\.env|wp-login|phpmyadmin|admin|select.+from|<script|\.\.\/)/i;

if (process.argv.includes("--help")) {
  console.log("  Kullanım: node opifex_honeypot.js [port=8088]");
  process.exit(0);
}

const server = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c.toString("utf8").slice(0, 2000)));
  req.on("end", () => {
    const ip = req.socket.remoteAddress || "unknown";
    const isSus = SUSPICIOUS.test(req.url + " " + body);
    const entry = {
      at: new Date().toISOString(),
      ip,
      method: req.method,
      url: req.url,
      ua: req.headers["user-agent"] || "",
      suspicious: isSus,
    };
    fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + "\n", "utf8");
    const tag = isSus ? "\x1b[91m[ŞÜPHELİ]\x1b[0m" : "\x1b[96m[İSTEK]\x1b[0m";
    console.log(`  ${tag} ${ip} -> ${req.method} ${req.url} (${entry.ua})`);
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`\x1b[95m  OPİFEX HONEYPOT MINI\x1b[0m — Dinleniyor: http://0.0.0.0:${PORT} (Log: ${LOG_FILE})`);
});
