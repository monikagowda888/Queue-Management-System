const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    queueId: {
      type: String,
      required: true,
    },
    tokenNumber: {
      type: Number,
      required: true,
    },
    serviceName: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    durationMinutes: {
      type: Number,
      default: 10,
    },
    status: {
      type: String,
      enum: ["scheduled", "in-progress", "done", "skipped"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Slot", slotSchema);
