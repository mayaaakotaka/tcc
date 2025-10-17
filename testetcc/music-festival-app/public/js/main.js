// This file contains the JavaScript code for the frontend functionality, including event listeners, dynamic content loading, and interactions with the backend API.

document.addEventListener('DOMContentLoaded', () => {
    const artistContainer = document.getElementById('artist-container');
    const voteButtons = document.querySelectorAll('.vote-button');

    // Function to load artists dynamically
    const loadArtists = async () => {
        try {
            const response = await fetch('/api/artists');
            const artists = await response.json();
            displayArtists(artists);
        } catch (error) {
            console.error('Error loading artists:', error);
        }
    };

    // Function to display artists in the gallery
    const displayArtists = (artists) => {
        artistContainer.innerHTML = '';
        artists.forEach(artist => {
            const artistDiv = document.createElement('div');
            artistDiv.className = 'pin';
            artistDiv.innerHTML = `
                <img src="${artist.image}" alt="${artist.name}">
                <div class="desc">${artist.name}</div>
                <div class="info">${artist.genre}</div>
                <button class="vote-button" data-id="${artist.id}">Vote</button>
            `;
            artistContainer.appendChild(artistDiv);
        });
    };

    // Event listener for vote buttons
    voteButtons.forEach(button => {
        button.addEventListener('click', async (event) => {
            const artistId = event.target.dataset.id;
            await submitVote(artistId);
        });
    });

    // Function to submit a vote
    const submitVote = async (artistId) => {
        try {
            const response = await fetch(`/api/vote/${artistId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ userId: 'currentUserId' }) // Replace with actual user ID
            });
            if (response.ok) {
                alert('Vote submitted successfully!');
            } else {
                alert('Error submitting vote.');
            }
        } catch (error) {
            console.error('Error submitting vote:', error);
        }
    };

    // Initial load of artists
    loadArtists();
});