const express = require("express");
const ChatSession = require("../models/ChatSession");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.use(authMiddleware);

// Create new chat session (POST /api/chats)
router.post("/", async (req, res) => {
  const { title } = req.body;
  const chat = await ChatSession.create({ userId: req.user.userId, title: title || "New Chat" });
  res.status(201).json({ chatId: chat._id, title: chat.title, createdAt: chat.createdAt });
});

// List user chats (GET /api/chats)
router.get("/", async (req, res) => {
  const chats = await ChatSession.find({ userId: req.user.userId }).sort({ updatedAt: -1 });
  res.json(chats.map(chat => ({
    chatId: chat._id,
    title: chat.title,
    createdAt: chat.createdAt,
    updatedAt: chat.updatedAt,
  })));
});

module.exports = router;
