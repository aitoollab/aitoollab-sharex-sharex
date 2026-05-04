#!/usr/bin/env node
/**
 * aitoollab-sharex-sharex
 * Auto-generated from opportunity research
 * 机会: ShareX/ShareX
 * 评分: 39/100
 */

const http = require("http");

const PORT = process.env.PORT || 3001;

// 健康检查
const healthEndpoint = {
  path: "/health",
  handler: () => { return { status: "ok", time: new Date().toISOString() } }
};

// 主 API 端点
const endpoints = [
  {
    path: "/api/info",
    handler: () => {
      return {
        project: "aitoollab-sharex-sharex",
        description: "AI tool",
        topics: ['avalonia', 'capture', 'color-picker', 'csharp', 'dropbox', 'file-sharing', 'file-upload', 'ftp', 'gif', 'gif-recorder', 'image-annotation', 'ocr', 'productivity', 'region-capture', 'screen-capture', 'screen-recorder', 'screenshot', 'share', 'sharex', 'url-shortener'],
        source: "ShareX/ShareX",
        generated: new Date().toISOString()
      }
    }
  }
];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-payment");

  if (pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(healthEndpoint.handler()));
    return;
  }

  if (pathname === "/api/info") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(endpoints[0].handler()));
    return;
  }

  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      name: "aitoollab-sharex-sharex",
      endpoints: ["/health", "/api/info"],
      source: "ShareX/ShareX"
    }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`aitoollab-sharex-sharex running on port ${PORT}`);
});
