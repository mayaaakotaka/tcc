// src/controllers/voteController.js

const Vote = require('../models/vote');
const Artist = require('../models/artist');

// Submit a vote for an artist
exports.submitVote = async (req, res) => {
    try {
        const { artistId, userId } = req.body;

        // Check if the user has already voted for this artist
        const existingVote = await Vote.findOne({ artistId, userId });
        if (existingVote) {
            return res.status(400).json({ message: 'You have already voted for this artist.' });
        }

        // Create a new vote
        const vote = new Vote({ artistId, userId });
        await vote.save();

        res.status(201).json({ message: 'Vote submitted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting vote.', error });
    }
};

// Get vote count for an artist
exports.getVoteCount = async (req, res) => {
    try {
        const { artistId } = req.params;

        const voteCount = await Vote.countDocuments({ artistId });
        res.status(200).json({ artistId, voteCount });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving vote count.', error });
    }
};