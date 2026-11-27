
# NOTEFLOW API

A simple REST API built using Node.js and Express.js to manage notes.

## Features

- Create a new note
- Get all notes
- Get a single note by ID
- Update an existing note
- Delete a note
- Input validation
- Error handling
- In-memory data storage

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Installation

1. Clone or download this project.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

## Run the Server

```bash
node server.js
```

Server runs at:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get a single note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Data Storage

This project uses an in-memory array to store notes. Data resets when the server restarts.

## Testing

All CRUD operations were tested successfully using Postman.

## Author

Mohamed Samsul Alam
