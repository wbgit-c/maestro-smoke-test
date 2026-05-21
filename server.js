// server.js (1001 bytes)

// server.js (967 bytes)

const http = require("node:http");

const PORT = Number(process.env.PORT) || 3000;
const VERSION = process.env.APP_VERSION || "0.1.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, version: VERSION, ts: new Date().toISOString() }));
    return;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(
    `<!doctype html><meta charset="utf-8"><title>maestro-smoke-test</title>` +
    `<body style="font-family:system-ui;padding:2rem;background:#0b0b10;color:#eee">` +
    `<h1>Hello World — test #5</h1>` +
    `<p>Version <code>${VERSION}</code> live at ${new Date().toISOString()}</p>` +
    `<p>This page is the smoke target for the Orchestrer Maestro release pipeline.</p>` +
    `</body>`,
  );
});

server.listen(PORT, () => {
  console.log(`maestro-smoke-test v${VERSION} listening on :${PORT}`);
});
