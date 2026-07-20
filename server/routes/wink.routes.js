const express = require('express');
const router = express.Router();
const Wink = require('../models/Wink');

// GET /api/winks - List all winks
router.get('/', async (req, res) => {
  try {
    const { senderId, receiverId, status } = req.query;
    const filter = {};
    if (senderId) filter.senderId = senderId;
    if (receiverId) filter.receiverId = receiverId;
    if (status) filter.status = status;

    const winks = await Wink.find(filter).sort({ timestamp: -1 });
    return res.status(200).json(winks);
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving winks', error: error.message });
  }
});

// GET /api/winks/:id - Retrieve a single wink
router.get('/:id', async (req, res) => {
  try {
    const wink = await Wink.findById(req.params.id);
    if (!wink) {
      return res.status(404).json({ message: 'Wink not found' });
    }
    return res.status(200).json(wink);
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving wink', error: error.message });
  }
});

// POST /api/winks - Create a new high-society interaction request (wink)
router.post('/', async (req, res) => {
  try {
    const { senderId, receiverId, message, status } = req.body;

    if (!senderId || !receiverId) {
      return res.status(400).json({ message: 'Both senderId and receiverId are required to establish an elite connection.' });
    }

    const newWink = new Wink({
      senderId,
      receiverId,
      message: message || "Sends an elegant glance across the room.",
      status: status || "Pending",
      timestamp: new Date()
    });

    const savedWink = await newWink.save();
    return res.status(201).json(savedWink);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create interaction request', error: error.message });
  }
});

// PUT /api/winks/:id - Update an interaction request (accept, decline, or update message)
router.put('/:id', async (req, res) => {
  try {
    const { senderId, receiverId, message, status } = req.body;
    
    const wink = await Wink.findById(req.params.id);
    if (!wink) {
      return res.status(404).json({ message: 'Wink interaction not found' });
    }

    if (senderId !== undefined) wink.senderId = senderId;
    if (receiverId !== undefined) wink.receiverId = receiverId;
    if (message !== undefined) wink.message = message;
    if (status !== undefined) wink.status = status;

    const updatedWink = await wink.save();
    return res.status(200).json(updatedWink);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to update interaction', error: error.message });
  }
});

// DELETE /api/winks/:id - Retract or delete an interaction request
router.delete('/:id', async (req, res) => {
  try {
    const deletedWink = await Wink.findByIdAndDelete(req.params.id);
    if (!deletedWink) {
      return res.status(404).json({ message: 'Wink interaction not found' });
    }
    return res.status(200).json({ message: 'Interaction request successfully rescinded', deletedWink });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting interaction request', error: error.message });
  }
});

module.exports = router;