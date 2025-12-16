const express = require("express");
const Message = require("../models/Message");
const ChatSession = require("../models/ChatSession");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.use(authMiddleware);

// Save new message (POST /api/messages)
router.post("/", async (req, res) => {
  const { chatId, text, sender="user" } = req.body;
  // Ensure chat belongs to user
  const chat = await ChatSession.findOne({ _id: chatId, userId: req.user.userId });
  if (!chat) return res.status(404).json({ message: "Chat not found." });
  
  const msg = await Message.create({
    chatId,
    userId: req.user.userId,
    sender,
    text,
    timestamp: new Date(),
  });
  // Optionally bump updatedAt:
  chat.updatedAt = new Date();
  await chat.save();
  res.status(201).json({ ...msg.toObject() });
});

// Get messages for a chat (GET /api/messages/:chatId)
router.get("/:chatId", async (req, res) => {
  const chat = await ChatSession.findOne({ _id: req.params.chatId, userId: req.user.userId });
  if (!chat) return res.status(404).json({ message: "Chat not found." });
  const messages = await Message.find({ chatId: chat._id }).sort({ timestamp: 1 });
  res.json(messages);
});

module.exports = router;
