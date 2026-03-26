const express = require("express");
const router = express.Router();
const {
  bookToken,
  getAllQueues,
  getUserQueues,
  getQueueStatus,
  updateStatus,
  cancelToken,
} = require("../controllers/queueController");

router.post("/book", bookToken);
router.get("/", getAllQueues);
router.get("/user/:userId", getUserQueues);
router.get("/status/:tokenCode", getQueueStatus);
router.patch("/:id/status", updateStatus);
router.delete("/:id", cancelToken);

module.exports = router;
