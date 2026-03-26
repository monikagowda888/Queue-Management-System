const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    userPhone: {
      type: String,
    },
    tokenCode: {
      type: String,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: [
        "booking_confirmed",
        "status_update",
        "near_turn",
        "cancelled",
        "general",
      ],
      default: "general",
    },
    channel: {
      type: String,
      enum: ["sms", "email", "in-app"],
      default: "in-app",
    },
    status: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    sentAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
