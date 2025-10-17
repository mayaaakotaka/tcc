const express = require('express');
const router = express.Router();
const artistController = require('../controllers/artistController');

// Route to get all artists
router.get('/', artistController.getAllArtists);

// Route to get a specific artist by ID
router.get('/:id', artistController.getArtistById);

// Route to add a new artist
router.post('/', artistController.addArtist);

// Route to update an existing artist
router.put('/:id', artistController.updateArtist);

// Route to delete an artist
router.delete('/:id', artistController.deleteArtist);

module.exports = router;