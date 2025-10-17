const Artist = require('../models/artist');

// Function to add a new artist
exports.addArtist = async (req, res) => {
    try {
        const newArtist = new Artist(req.body);
        await newArtist.save();
        res.status(201).json({ message: 'Artist added successfully', artist: newArtist });
    } catch (error) {
        res.status(400).json({ message: 'Error adding artist', error });
    }
};

// Function to get all artists
exports.getAllArtists = async (req, res) => {
    try {
        const artists = await Artist.find();
        res.status(200).json(artists);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving artists', error });
    }
};

// Function to get artist details by ID
exports.getArtistById = async (req, res) => {
    try {
        const artist = await Artist.findById(req.params.id);
        if (!artist) {
            return res.status(404).json({ message: 'Artist not found' });
        }
        res.status(200).json(artist);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving artist', error });
    }
};

// Function to update artist details
exports.updateArtist = async (req, res) => {
    try {
        const artist = await Artist.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!artist) {
            return res.status(404).json({ message: 'Artist not found' });
        }
        res.status(200).json({ message: 'Artist updated successfully', artist });
    } catch (error) {
        res.status(400).json({ message: 'Error updating artist', error });
    }
};

// Function to delete an artist
exports.deleteArtist = async (req, res) => {
    try {
        const artist = await Artist.findByIdAndDelete(req.params.id);
        if (!artist) {
            return res.status(404).json({ message: 'Artist not found' });
        }
        res.status(200).json({ message: 'Artist deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting artist', error });
    }
};