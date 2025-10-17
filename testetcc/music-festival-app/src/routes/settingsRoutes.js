const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');

// Route to get user settings
router.get('/settings', settingsController.getUserSettings);

// Route to update user settings
router.put('/settings', settingsController.updateUserSettings);

// Route to delete user account
router.delete('/settings', settingsController.deleteUserAccount);

module.exports = router;