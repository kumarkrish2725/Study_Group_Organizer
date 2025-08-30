const express = require('express');
const router = express.Router();
const Group = require('../models/Group');
const User = require('../models/User');

// Create group
router.post('/', async (req, res) => {
  const { name, subject, description } = req.body;
  const group = new Group({ name, subject, description });
  await group.save();
  res.status(201).json(group);
});

// List all groups
router.get('/', async (req, res) => {
  const groups = await Group.find();
  res.json(groups);
});

// Join group
router.post('/:id/join', async (req, res) => {
  const { userId } = req.body;
  const group = await Group.findById(req.params.id);
  const user = await User.findById(userId);
  if (!group.members.includes(userId)) {
    group.members.push(userId);
    user.joinedGroups.push(group._id);
    await group.save();
    await user.save();
  }
  res.json({ message: 'Joined group' });
});

// Leave group
router.post('/:id/leave', async (req, res) => {
  const { userId } = req.body;
  const group = await Group.findById(req.params.id);
  const user = await User.findById(userId);
  group.members = group.members.filter(id => id.toString() !== userId);
  user.joinedGroups = user.joinedGroups.filter(id => id.toString() !== group._id.toString());
  await group.save();
  await user.save();
  res.json({ message: 'Left group' });
});

module.exports = router;