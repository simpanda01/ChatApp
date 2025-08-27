const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let messages = [];

// Get all messages
app.get("/messages", (req, res) => {
  res.json(messages);
});

// Post a new message
app.post("/messages", (req, res) => {
  const newMessage = { text: req.body.text };
  messages.push(newMessage);
  res.json(newMessage);
});

const PORT = 5001;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
