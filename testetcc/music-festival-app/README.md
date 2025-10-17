# Music Festival App

## Overview
The Music Festival App is a web application designed to showcase bands and artists participating in a music festival. It features a Pinterest-like layout for displaying artist profiles, user voting capabilities, and sections for user login, registration, and settings management. The design is inspired by the album cover of "In Absentia" by Porcupine Tree, providing a unique and engaging user experience.

## Project Structure
```
music-festival-app
├── public
│   ├── css
│   │   └── styles.css        # Styles for the website
│   ├── js
│   │   └── main.js           # Frontend JavaScript functionality
│   ├── images                # Directory for festival-related images
│   └── index.html            # Main HTML document
├── src
│   ├── controllers           # Contains controller files for handling requests
│   │   ├── artistController.js
│   │   ├── userController.js
│   │   ├── voteController.js
│   │   └── settingsController.js
│   ├── models                # Contains model definitions for the application
│   │   ├── artist.js
│   │   ├── user.js
│   │   └── vote.js
│   ├── routes                # Contains route definitions for API endpoints
│   │   ├── artistRoutes.js
│   │   ├── userRoutes.js
│   │   ├── voteRoutes.js
│   │   └── settingsRoutes.js
│   ├── app.js                # Main entry point for the Node.js backend
│   └── config
│       └── db.js            # Database configuration and connection logic
├── package.json              # npm configuration file
├── README.md                 # Project documentation
└── .env                      # Environment variables for sensitive information
```

## Features
- **Responsive Design**: The application is designed to be fully responsive, ensuring a seamless experience across devices.
- **Artist Showcase**: A visually appealing layout to display artists and bands, including images, descriptions, and performance times.
- **Voting System**: Users can vote for their favorite artists, with real-time vote counting.
- **User Authentication**: Secure login and registration for users to manage their profiles and settings.
- **Artist Registration**: A section for artists to register and provide their details for the festival.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd music-festival-app
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file in the root directory and add your environment variables (e.g., database connection strings).
5. Start the server:
   ```
   npm start
   ```
6. Open your browser and navigate to `http://localhost:3000` to view the application.

## Usage Guidelines
- Users can register and log in to access personalized features.
- Artists can submit their profiles for inclusion in the festival lineup.
- Users can vote for their favorite artists, and results will be displayed dynamically.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.