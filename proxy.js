const http = require("http");
const httpProxy = require("http-proxy");

// ساخت پروکسی
const proxy = httpProxy.createProxyServer({});

// ساخت سرور
const server = http.createServer((req, res) => {

  console.log("──────────────");
  console.log("URL:", req.url);
  console.log("METHOD:", req.method);
  console.log("HEADERS:", req.headers);
  console.log("──────────────");

  const target = "http://example.com";
  req.headers["host"] = "example.com";

  proxy.web(req, res, { target });
});

server.listen(8000, () => {
  console.log("Proxy server running on localhost");
});
