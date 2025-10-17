// src/controllers/settingsController.js

const User = require('../models/user');

// Get user settings
exports.getUserSettings = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user.settings);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Update user settings
exports.updateUserSettings = async (req, res) => {
    try {
        const userId = req.user.id;
        const { settings } = req.body;
        const user = await User.findByIdAndUpdate(userId, { settings }, { new: true });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'Settings updated successfully', settings: user.settings });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};