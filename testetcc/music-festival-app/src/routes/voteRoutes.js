// ...existing code...
const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

// endpoints de exemplo — ajuste conforme sua API
router.get('/', voteController.listVotes);
router.get('/:id', voteController.getVote);
router.post('/', voteController.createVote);

module.exports = router;
// ...existing code...