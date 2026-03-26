require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const queueRoutes = require("./routes/queueRoutes");

const app = express();
const PORT = process.env.PORT || 5002;

connectDB();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (req, res) =>
  res.json({ service: "queue-service", status: "ok" })
);

app.use("/api/queues", queueRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Queue Service Error" });
});

app.listen(PORT, () =>
  console.log(`🎫 Queue Service running on http://localhost:${PORT}`)
);
