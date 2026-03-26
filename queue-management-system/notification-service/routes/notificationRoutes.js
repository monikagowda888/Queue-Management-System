const express = require("express");
const router = express.Router();
const {
  sendNotification,
  getUserNotifications,
  getAllNotifications,
  deleteNotification,
} = require("../controllers/notificationController");

router.post("/send", sendNotification);
router.get("/", getAllNotifications);
router.get("/user/:userId", getUserNotifications);
router.delete("/:id", deleteNotification);

module.exports = router;
