require("dotenv").config();
const http = require("http");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

// Import Models & Routes
const Message = require("./models/Message");
const Notification = require("./models/Notification");
const messageRoutes = require("./routes/messageRoutes");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();

// ✅ Middleware
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
  })
);
app.use(express.json());

// ✅ API Routes
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => res.send("🚀 SNS Chat + Notification Backend Running!"));

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// ✅ HTTP + Socket.IO Server
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"],
  },
});

// Track Online Users
const onlineUsers = new Map();

// ✅ Socket.IO Events
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // Register connected user
  socket.on("registerUser", (username) => {
    onlineUsers.set(username, socket.id);
    console.log(`✅ ${username} connected with socket ${socket.id}`);
  });

  // 📩 Handle Chat Messages (with auto notification)
  socket.on("sendMessage", async (data) => {
    try {
      const { sender, receiver, message } = data;

      // 💾 Save message to DB
      const newMessage = await Message.create({ sender, receiver, message });

      // 🔔 Create automatic notification for receiver
      const notification = await Notification.create({
        user: receiver,
        sender,
        type: "message",
        message: `${sender} sent you a message 💬`,
      });

      // 🎯 Send message + notification to receiver (if online)
      const receiverSocket = onlineUsers.get(receiver);
      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveMessage", newMessage);
        io.to(receiverSocket).emit("receiveNotification", notification);
      }

      // ✅ Also send message back to sender for instant UI update
      socket.emit("receiveMessage", newMessage);

      console.log(`💬 ${sender} → ${receiver}: ${message}`);
      console.log(`🔔 Notification sent to ${receiver}`);
    } catch (err) {
      console.error("❌ Error sending message:", err.message);
    }
  });

  // 🔔 Handle Manual Notifications (like, comment, etc.)
  socket.on("sendNotification", async (data) => {
    try {
      const { user, sender, type, message } = data;

      // Save notification to DB
      const notif = await Notification.create({ user, sender, type, message });

      // Send in real-time if user is online
      const receiverSocket = onlineUsers.get(user);
      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveNotification", notif);
      }

      console.log(`🔔 Notification sent from ${sender} → ${user}: ${message}`);
    } catch (err) {
      console.error("❌ Notification error:", err.message);
    }
  });

  // ❌ Disconnect
  socket.on("disconnect", () => {
    for (let [user, id] of onlineUsers.entries()) {
      if (id === socket.id) {
        onlineUsers.delete(user);
        console.log(`🔴 ${user} disconnected`);
        break;
      }
    }
  });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
