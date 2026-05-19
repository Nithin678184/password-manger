const Password = require('../models/Password');

// @desc    Get passwords
// @route   GET /api/passwords
// @access  Private
const getPasswords = async (req, res) => {
  try {
    const passwords = await Password.find({ userId: req.user.id });
    res.status(200).json(passwords);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single password
// @route   GET /api/passwords/:id
// @access  Private
const getPasswordById = async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({ message: 'Password not found' });
    }

    // Make sure the logged in user matches the password user
    if (password.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    res.status(200).json(password);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Set password
// @route   POST /api/passwords
// @access  Private
const setPassword = async (req, res) => {
  try {
    const { websiteName, websiteUrl, username, password, category, notes } = req.body;

    if (!websiteName || !username || !password) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    const newPassword = await Password.create({
      userId: req.user.id,
      websiteName,
      websiteUrl,
      username,
      password,
      category,
      notes,
    });

    res.status(201).json(newPassword);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update password
// @route   PUT /api/passwords/:id
// @access  Private
const updatePassword = async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({ message: 'Password not found' });
    }

    // Make sure the logged in user matches the password user
    if (password.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedPassword = await Password.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedPassword);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete password
// @route   DELETE /api/passwords/:id
// @access  Private
const deletePassword = async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({ message: 'Password not found' });
    }

    // Make sure the logged in user matches the password user
    if (password.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await password.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getPasswords,
  getPasswordById,
  setPassword,
  updatePassword,
  deletePassword,
};
