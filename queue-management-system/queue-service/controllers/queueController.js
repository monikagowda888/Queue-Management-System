const axios = require("axios");
const Queue = require("../models/Queue");

const today = () => new Date().toISOString().split("T")[0];

// POST /api/queues/book
exports.bookToken = async (req, res) => {
  try {
    const { userId, userName, userPhone, serviceName } = req.body;

    if (!userId || !userName || !userPhone || !serviceName)
      return res.status(400).json({ error: "All fields are required" });

    // Get next token number for today
    const count = await Queue.countDocuments({ date: today() });
    const tokenNumber = count + 1;

    const queue = await Queue.create({
      userId,
      userName,
      userPhone,
      serviceName,
      tokenNumber,
      position: tokenNumber,
      date: today(),
    });

    // Request slot assignment (fire-and-forget with error handling)
    try {
      const slotRes = await axios.post(
        `${process.env.SLOT_SERVICE_URL}/api/slots/assign`,
        { queueId: queue._id, tokenNumber, serviceName, date: today() }
      );
      queue.slotId = slotRes.data.slot?._id;
      queue.estimatedTime = slotRes.data.slot?.startTime;
      await queue.save();
    } catch (slotErr) {
      console.warn("⚠️ Slot service unavailable:", slotErr.message);
    }

    // Trigger notification (fire-and-forget)
    try {
      await axios.post(
        `${process.env.NOTIFICATION_SERVICE_URL}/api/notifications/send`,
        {
          userId,
          userPhone,
          message: `Your token ${queue.tokenCode} has been booked for ${serviceName}. Position: ${tokenNumber}`,
          type: "booking_confirmed",
          tokenCode: queue.tokenCode,
        }
      );
    } catch (notifErr) {
      console.warn("⚠️ Notification service unavailable:", notifErr.message);
    }

    res.status(201).json({ message: "Token booked successfully", queue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/queues/
exports.getAllQueues = async (req, res) => {
  try {
    const { date, status } = req.query;
    const filter = {};
    if (date) filter.date = date;
    else filter.date = today();
    if (status) filter.status = status;

    const queues = await Queue.find(filter).sort({ tokenNumber: 1 });
    res.json({ count: queues.length, queues });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/queues/user/:userId
exports.getUserQueues = async (req, res) => {
  try {
    const queues = await Queue.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json({ count: queues.length, queues });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/queues/status/:tokenCode
exports.getQueueStatus = async (req, res) => {
  try {
    const queue = await Queue.findOne({ tokenCode: req.params.tokenCode });
    if (!queue) return res.status(404).json({ error: "Token not found" });

    const ahead = await Queue.countDocuments({
      date: queue.date,
      status: "waiting",
      tokenNumber: { $lt: queue.tokenNumber },
    });

    res.json({ queue, aheadCount: ahead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/queues/:id/status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const valid = ["waiting", "serving", "completed", "cancelled"];
    if (!valid.includes(status))
      return res.status(400).json({ error: "Invalid status" });

    const queue = await Queue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!queue) return res.status(404).json({ error: "Queue not found" });

    // Notify user on status change
    try {
      await axios.post(
        `${process.env.NOTIFICATION_SERVICE_URL}/api/notifications/send`,
        {
          userId: queue.userId,
          userPhone: queue.userPhone,
          message: `Your token ${queue.tokenCode} status updated to: ${status.toUpperCase()}`,
          type: "status_update",
          tokenCode: queue.tokenCode,
        }
      );
    } catch (_) {}

    res.json({ message: "Status updated", queue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/queues/:id
exports.cancelToken = async (req, res) => {
  try {
    const queue = await Queue.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    if (!queue) return res.status(404).json({ error: "Token not found" });
    res.json({ message: "Token cancelled", queue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
