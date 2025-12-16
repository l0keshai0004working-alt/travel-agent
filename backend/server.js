// server.js

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const authRoutes = require("./routes/auth.js");
const authMiddleware = require("./middleware/authMiddleware.js");
const messagesRouter = require("./routes/messages");
const chatRoutes = require("./routes/chats");

dotenv.config();
connectDB();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/messages", messagesRouter);


// example protected route for later (trips, chat, etc.)
app.get("/api/protected/hello", authMiddleware, (req, res) => {
  res.json({ message: `Hello user ${req.user.userId}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
