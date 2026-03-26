const Notification = require("../models/Notification");

// POST /api/notifications/send
exports.sendNotification = async (req, res) => {
  try {
    const { userId, userPhone, message, type, tokenCode, channel } = req.body;

    if (!userId || !message)
      return res.status(400).json({ error: "userId and message are required" });

    const notification = await Notification.create({
      userId,
      userPhone,
      message,
      type: type || "general",
      tokenCode,
      channel: channel || "in-app",
      status: "pending",
    });

    // ── Simulate delivery (swap for real Twilio/SendGrid in production) ──
    console.log(`📨 Notification [${notification.type}] → User ${userId}`);
    console.log(`   Message: ${message}`);

    notification.status = "sent";
    notification.sentAt = new Date();
    await notification.save();

    res.status(201).json({ message: "Notification sent", notification });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/notifications/user/:userId
exports.getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json({ count: notifications.length, notifications });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/notifications/
exports.getAllNotifications = async (req, res) => {
  try {
    const { type, status } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;

    const notifications = await Notification.find(filter).sort({
      createdAt: -1,
    });
    res.json({ count: notifications.length, notifications });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/notifications/:id
exports.deleteNotification = async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
