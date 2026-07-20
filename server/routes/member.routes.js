const express = require('express');
const router = express.Router();
const Member = require('../models/Member');

// Helper for validating Member model data
const validateMemberData = (data) => {
  const errors = [];
  if (!data.fullName || typeof data.fullName !== 'string' || !data.fullName.trim()) {
    errors.push('Full name is required and must be a valid string.');
  }
  if (data.age !== undefined && data.age !== null) {
    const ageNum = Number(data.age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
      errors.push('Age must be a valid number between 18 and 120.');
    }
  }
  return errors;
};

// GET /api/members - List members (with optional search, gender, netWorth, and isFeatured filtering)
router.get('/', async (req, res) => {
  try {
    const { search, gender, isFeatured, minAge, maxAge } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { occupation: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } }
      ];
    }

    if (gender) {
      query.gender = gender;
    }

    if (isFeatured !== undefined) {
      query.isFeatured = isFeatured === 'true';
    }

    if (minAge || maxAge) {
      query.age = {};
      if (minAge) query.age.$gte = Number(minAge);
      if (maxAge) query.age.$lte = Number(maxAge);
    }

    const members = await Member.find(query).sort({ createdAt: -1 });
    return res.status(200).json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    return res.status(500).json({ error: 'Internal server error while retrieving members.' });
  }
});

// GET /api/members/:id - Get a single elite member profile
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ error: 'Elite member not found.' });
    }
    return res.status(200).json(member);
  } catch (error) {
    console.error('Error fetching member details:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid member ID format.' });
    }
    return res.status(500).json({ error: 'Internal server error while retrieving member details.' });
  }
});

// POST /api/members - Create a new high-society member profile
router.post('/', async (req, res) => {
  try {
    const errors = validateMemberData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const {
      fullName,
      age,
      gender,
      occupation,
      netWorth,
      bio,
      avatarUrl,
      location,
      isFeatured,
      hobbies
    } = req.body;

    const newMember = new Member({
      fullName: fullName.trim(),
      age: age ? Number(age) : undefined,
      gender: gender || 'Not Specified',
      occupation: occupation || 'Entrepreneur',
      netWorth: netWorth || 'High Society',
      bio: bio || '',
      avatarUrl: avatarUrl || `https://picsum.photos/800/500?random=${Math.floor(Math.random() * 1000)}`,
      location: location || 'Global Citizen',
      isFeatured: isFeatured === true || isFeatured === 'true',
      hobbies: hobbies || ''
    });

    const savedMember = await newMember.save();
    return res.status(201).json(savedMember);
  } catch (error) {
    console.error('Error creating member profile:', error);
    return res.status(500).json({ error: 'Internal server error while creating member profile.' });
  }
});

// PUT /api/members/:id - Update an existing member profile
router.put('/:id', async (req, res) => {
  try {
    const errors = validateMemberData(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const {
      fullName,
      age,
      gender,
      occupation,
      netWorth,
      bio,
      avatarUrl,
      location,
      isFeatured,
      hobbies
    } = req.body;

    const updateData = {
      fullName: fullName.trim(),
      age: age ? Number(age) : undefined,
      gender,
      occupation,
      netWorth,
      bio,
      avatarUrl,
      location,
      isFeatured: isFeatured === true || isFeatured === 'true',
      hobbies
    };

    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedMember) {
      return res.status(404).json({ error: 'Member not found or could not be updated.' });
    }

    return res.status(200).json(updatedMember);
  } catch (error) {
    console.error('Error updating member profile:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid member ID format.' });
    }
    return res.status(500).json({ error: 'Internal server error while updating member profile.' });
  }
});

// DELETE /api/members/:id - Delete / remove a member profile
router.delete('/:id', async (req, res) => {
  try {
    const deletedMember = await Member.findByIdAndDelete(req.params.id);
    if (!deletedMember) {
      return res.status(404).json({ error: 'Member not found or already deleted.' });
    }
    return res.status(200).json({ message: 'Member profile successfully deleted.', deletedMember });
  } catch (error) {
    console.error('Error deleting member profile:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid member ID format.' });
    }
    return res.status(500).json({ error: 'Internal server error while removing member profile.' });
  }
});

module.exports = router;