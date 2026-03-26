require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();
const PORT = process.env.PORT || 5004;

connectDB();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (req, res) =>
  res.json({ service: "notification-service", status: "ok" })
);

app.use("/api/notifications", notificationRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Notification Service Error" });
});

app.listen(PORT, () =>
  console.log(`🔔 Notification Service running on http://localhost:${PORT}`)
);
