const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// User registration route
router.post('/register', userController.registerUser);

// User login route
router.post('/login', userController.loginUser);

// Get user profile route
router.get('/profile', userController.getUserProfile);

// Update user settings route
router.put('/settings', userController.updateUserSettings);

module.exports = router;