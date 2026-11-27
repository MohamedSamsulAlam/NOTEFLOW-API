# NOTEFLOW – Notes Management Application

A simple and user-friendly Notes Management Application built using Node.js, Express.js, HTML, CSS, and JavaScript.

NOTEFLOW allows users to create, view, update, delete, search, and manage their notes through a REST API and a premium Champagne Gold themed user interface.

## Features

### Notes Management
- Create new notes
- View all notes
- View a single note by ID
- Update existing notes
- Delete notes

### Additional Features
- Add or remove notes from Favorites
- View recently created or updated notes
- Search notes by title or content
- Input validation
- Error handling
- In-memory data storage

### User Interface
- Premium Champagne Gold theme
- Clean and simple dashboard
- Sidebar navigation
- Responsive note cards
- Create and Edit note modal

## Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript
- Postman

## Installation

1. Clone or download this repository.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

## Run the Server

```bash
node server.js
```

Open the application in your browser:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get a single note |
| GET | /api/notes/favorites | Get favorite notes |
| GET | /api/notes/recent | Get recent notes |
| PUT | /api/notes/:id | Update a note |
| PATCH | /api/notes/:id/favorite | Toggle favorite status |
| DELETE | /api/notes/:id | Delete a note |

## Data Storage

This project uses an in-memory array to store notes.

Note: All notes are reset when the server restarts.

## Testing

CRUD operations and additional features were tested successfully.

## Author

Mohamed Samsul Alam