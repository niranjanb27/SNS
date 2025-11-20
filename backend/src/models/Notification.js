const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user: { type: String, required: true }, // receiver
    sender: { type: String, required: true }, // sender
    type: { type: String, enum: ["like", "comment", "message"], default: "message" },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
