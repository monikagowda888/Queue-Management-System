require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const slotRoutes = require("./routes/slotRoutes");

const app = express();
const PORT = process.env.PORT || 5003;

connectDB();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (req, res) =>
  res.json({ service: "slot-service", status: "ok" })
);

app.use("/api/slots", slotRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Slot Service Error" });
});

app.listen(PORT, () =>
  console.log(`🕐 Slot Service running on http://localhost:${PORT}`)
);
