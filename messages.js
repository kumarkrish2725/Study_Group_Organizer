const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Post message
router.post('/', async (req, res) => {
  const { groupId, userId, content } = req.body;
  const message = new Message({ group: groupId, user: userId, content });
  await message.save();
  res.status(201).json(message);
});

// Get messages for a group
router.get('/:groupId', async (req, res) => {
  const messages = await Message.find({ group: req.params.groupId }).populate('user', 'username');
  res.json(messages);
});

module.exports = router;
