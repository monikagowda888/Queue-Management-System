const Slot = require("../models/Slot");

const DURATION = parseInt(process.env.SLOT_DURATION_MINUTES || "10");
const START_HOUR = process.env.WORKING_HOURS_START || "09:00";

// Helper: add minutes to HH:MM string
const addMinutes = (time, mins) => {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
};

// POST /api/slots/assign
exports.assignSlot = async (req, res) => {
  try {
    const { queueId, tokenNumber, serviceName, date } = req.body;

    if (!queueId || !tokenNumber || !serviceName || !date)
      return res.status(400).json({ error: "Missing required fields" });

    // Calculate start time based on token position
    const offset = (tokenNumber - 1) * DURATION;
    const startTime = addMinutes(START_HOUR, offset);
    const endTime = addMinutes(startTime, DURATION);

    const slot = await Slot.create({
      queueId,
      tokenNumber,
      serviceName,
      date,
      startTime,
      endTime,
      durationMinutes: DURATION,
    });

    res.status(201).json({ message: "Slot assigned", slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/slots/
exports.getAllSlots = async (req, res) => {
  try {
    const { date, status } = req.query;
    const filter = {};
    if (date) filter.date = date;
    if (status) filter.status = status;

    const slots = await Slot.find(filter).sort({ tokenNumber: 1 });
    res.json({ count: slots.length, slots });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/slots/:id
exports.getSlotById = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) return res.status(404).json({ error: "Slot not found" });
    res.json({ slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/slots/queue/:queueId
exports.getSlotByQueue = async (req, res) => {
  try {
    const slot = await Slot.findOne({ queueId: req.params.queueId });
    if (!slot) return res.status(404).json({ error: "No slot for this queue" });
    res.json({ slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/slots/:id/status
exports.updateSlotStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const valid = ["scheduled", "in-progress", "done", "skipped"];
    if (!valid.includes(status))
      return res.status(400).json({ error: "Invalid status value" });

    const slot = await Slot.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!slot) return res.status(404).json({ error: "Slot not found" });
    res.json({ message: "Slot status updated", slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
