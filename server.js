
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: Read JSON data from requests
app.use(express.json());

// Temporary Notes Storage
let notes = [
    {
        id: 1,
        title: "My First Note",
        content: "Welcome to NOTEFLOW!"
    }
];

// Generate unique IDs for new notes
let nextId = Math.max(0, ...notes.map(note => note.id)) + 1;


// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).send("Welcome to NOTEFLOW API!");
});


// CREATE - Add a New Note
app.post("/api/notes", (req, res) => {
    try {
        const { title, content } = req.body;

        if (
            typeof title !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Valid title and content are required"
            });
        }

        const newNote = {
            id: nextId++,
            title: title.trim(),
            content: content.trim()
        };

        notes.push(newNote);

        res.status(201).json({
            message: "Note created successfully",
            note: newNote
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create note"
        });
    }
});


// READ - Get All Notes
app.get("/api/notes", (req, res) => {
    try {
        res.status(200).json({
            message: "Notes retrieved successfully",
            notes: notes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve notes"
        });
    }
});


// READ - Get a Single Note
app.get("/api/notes/:id", (req, res) => {
    try {
        const noteId = Number(req.params.id);

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const note = notes.find(n => n.id === noteId);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note retrieved successfully",
            note: note
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve note"
        });
    }
});


// UPDATE - Update an Existing Note
app.put("/api/notes/:id", (req, res) => {
    try {
        const noteId = Number(req.params.id);
        const { title, content } = req.body;

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const note = notes.find(n => n.id === noteId);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        if (
            typeof title !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Valid title and content are required"
            });
        }

        note.title = title.trim();
        note.content = content.trim();

        res.status(200).json({
            message: "Note updated successfully",
            note: note
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update note"
        });
    }
});


// DELETE - Delete an Existing Note
app.delete("/api/notes/:id", (req, res) => {
    try {
        const noteId = Number(req.params.id);

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const noteIndex = notes.findIndex(n => n.id === noteId);

        if (noteIndex === -1) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        const deletedNote = notes.splice(noteIndex, 1);

        res.status(200).json({
            message: "Note deleted successfully",
            note: deletedNote[0]
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete note"
        });
    }
});


// Handle unknown API routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});


// Start Server
app.listen(PORT, () => {
    console.log(`NOTEFLOW API running on http://localhost:${PORT}`);
});
