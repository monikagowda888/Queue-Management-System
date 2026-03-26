require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const proxy = require("express-http-proxy");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// ── Health check ──────────────────────────────────────────
app.get("/health", (req, res) =>
  res.json({ status: "API Gateway running", timestamp: new Date() })
);

// ── Route → Service mapping ───────────────────────────────
app.use(
  "/api/users",
  proxy(process.env.USER_SERVICE_URL, {
    proxyReqPathResolver: (req) => `/api/users${req.url}`,
  })
);

app.use(
  "/api/queues",
  proxy(process.env.QUEUE_SERVICE_URL, {
    proxyReqPathResolver: (req) => `/api/queues${req.url}`,
  })
);

app.use(
  "/api/slots",
  proxy(process.env.SLOT_SERVICE_URL, {
    proxyReqPathResolver: (req) => `/api/slots${req.url}`,
  })
);

app.use(
  "/api/notifications",
  proxy(process.env.NOTIFICATION_SERVICE_URL, {
    proxyReqPathResolver: (req) => `/api/notifications${req.url}`,
  })
);

// ── 404 handler ───────────────────────────────────────────
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// ── Global error handler ──────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Gateway Error" });
});

app.listen(PORT, () =>
  console.log(`🚀 API Gateway running on http://localhost:${PORT}`)
);
