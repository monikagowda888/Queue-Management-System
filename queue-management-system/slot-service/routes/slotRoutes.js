const express = require("express");
const router = express.Router();
const {
  assignSlot,
  getAllSlots,
  getSlotById,
  getSlotByQueue,
  updateSlotStatus,
} = require("../controllers/slotController");

router.post("/assign", assignSlot);
router.get("/", getAllSlots);
router.get("/queue/:queueId", getSlotByQueue);
router.get("/:id", getSlotById);
router.patch("/:id/status", updateSlotStatus);

module.exports = router;
