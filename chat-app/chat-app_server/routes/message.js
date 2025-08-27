import express from "express";
import Message from "../models/Message.js";
import verifyToken  from "../middleware/verifyToken.js";

const router = express.Router();

// Send message
router.post("/", verifyToken, async (req, res) => {
  try {
    const newMessage = new Message({
      sender: req.user.id,
      receiver: req.body.receiver,
      text: req.body.text,
    });

    const savedMessage = await newMessage.save();
    res.status(201).json(savedMessage);
  } catch (err) {
    res.status(500).json({ error: "Failed to send message" });
  }
});

// Fetch messages
router.get("/:receiverId", verifyToken, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user.id, receiver: req.params.receiverId },
        { sender: req.params.receiverId, receiver: req.user.id },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
