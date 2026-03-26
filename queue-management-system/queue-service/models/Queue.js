const mongoose = require("mongoose");

const queueSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    userPhone: {
      type: String,
      required: true,
    },
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    tokenNumber: {
      type: Number,
      required: true,
    },
    tokenCode: {
      type: String,
      unique: true,
    },
    status: {
      type: String,
      enum: ["waiting", "serving", "completed", "cancelled"],
      default: "waiting",
    },
    slotId: {
      type: String,
      default: null,
    },
    estimatedTime: {
      type: String,
      default: null,
    },
    position: {
      type: Number,
      default: 0,
    },
    date: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Auto-generate token code
queueSchema.pre("save", function (next) {
  if (!this.tokenCode) {
    this.tokenCode = `TKN-${this.date.replace(/-/g, "")}-${String(
      this.tokenNumber
    ).padStart(4, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Queue", queueSchema);
