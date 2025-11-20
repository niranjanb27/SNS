const express = require("express");
const Notification = require("../models/Notification");
const router = express.Router();

// Get notifications for a user
router.get("/:username", async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.params.username }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Mark all as read
router.put("/:username/read", async (req, res) => {
  await Notification.updateMany({ user: req.params.username }, { $set: { isRead: true } });
  res.json({ message: "All notifications marked as read" });
});

module.exports = router;
