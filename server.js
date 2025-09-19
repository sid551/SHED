#!/usr/bin/env node

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

// MIME types for different file extensions
const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject",
};

// Configuration
const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || "localhost";

// Create HTTP server
const server = http.createServer((req, res) => {
  // Parse URL
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;

  // Remove leading slash and resolve path
  if (pathname === "/") {
    pathname = "/index.html";
  }

  const filePath = path.join(__dirname, pathname);
  const ext = path.parse(filePath).ext;

  // Set CORS headers for development
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle OPTIONS requests
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Check if file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // File not found
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>404 - Page Not Found</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            h1 { color: #dc3545; }
            a { color: #007bff; text-decoration: none; }
            a:hover { text-decoration: underline; }
          </style>
        </head>
        <body>
          <h1>404 - Page Not Found</h1>
          <p>The requested page <strong>${pathname}</strong> was not found.</p>
          <p><a href="/">← Back to Home</a></p>
        </body>
        </html>
      `);
      return;
    }

    // Read and serve file
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal Server Error");
        return;
      }

      // Set content type
      const contentType = mimeTypes[ext] || "application/octet-stream";

      // Set cache headers for development (no cache)
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");

      res.writeHead(200, { "Content-Type": contentType });
      res.end(data);
    });
  });
});

// Start server
server.listen(PORT, HOST, () => {
  console.log("🚀 S.H.E.D NGO Website Development Server");
  console.log("=====================================");
  console.log(`📍 Server running at: http://${HOST}:${PORT}`);
  console.log(`📁 Serving files from: ${__dirname}`);
  console.log("🔄 Auto-reload: Manual refresh required");
  console.log("🌐 CORS: Enabled for development");
  console.log("💾 Cache: Disabled for development");
  console.log("=====================================");
  console.log("📋 Available pages:");
  console.log(`   🏠 Homepage: http://${HOST}:${PORT}`);
  console.log(`   🔐 Login: http://${HOST}:${PORT}/pages/login.html`);
  console.log(`   📝 Register: http://${HOST}:${PORT}/pages/register.html`);
  console.log(`   💰 Donate: http://${HOST}:${PORT}/pages/donation.HTML`);
  console.log(`   📞 Contact: http://${HOST}:${PORT}/pages/contact.html`);
  console.log(`   👨‍💼 Admin: http://${HOST}:${PORT}/pages/admin.html`);
  console.log("=====================================");
  console.log("Press Ctrl+C to stop the server");

  // Auto-open browser (Windows)
  if (process.platform === "win32") {
    const { exec } = require("child_process");
    exec(`start http://${HOST}:${PORT}`);
  }
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n🛑 Shutting down server...");
  server.close(() => {
    console.log("✅ Server stopped successfully");
    process.exit(0);
  });
});

// Error handling
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use. Try a different port:`);
    console.error(`   PORT=8001 node server.js`);
  } else {
    console.error("❌ Server error:", err);
  }
  process.exit(1);
});
