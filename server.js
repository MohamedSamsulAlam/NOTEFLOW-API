
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Temporary Notes Storage
const now = () => new Date().toISOString();

let notes = [
    {
        id: 1,
        title: "My First Note",
        content: "Welcome to NOTEFLOW!",
        isFavorite: false,
        createdAt: now(),
        updatedAt: now()
    }
];

// Generate unique IDs
let nextId = Math.max(0, ...notes.map(note => note.id)) + 1;


// Validate Note ID
function getValidNoteId(id) {
    const noteId = Number(id);
    return Number.isInteger(noteId) && noteId > 0
        ? noteId
        : null;
}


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

        const timestamp = now();

        const newNote = {
            id: nextId++,
            title: title.trim(),
            content: content.trim(),
            isFavorite: false,
            createdAt: timestamp,
            updatedAt: timestamp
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


// READ - Get Favorite Notes
app.get("/api/notes/favorites", (req, res) => {
    try {
        const favoriteNotes = notes.filter(
            note => note.isFavorite
        );

        res.status(200).json({
            message: "Favorite notes retrieved successfully",
            notes: favoriteNotes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve favorite notes"
        });
    }
});


// READ - Get Recent Notes
app.get("/api/notes/recent", (req, res) => {
    try {
        const recentNotes = [...notes].sort(
            (a, b) =>
                new Date(b.updatedAt) - new Date(a.updatedAt)
        );

        res.status(200).json({
            message: "Recent notes retrieved successfully",
            notes: recentNotes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve recent notes"
        });
    }
});


// READ - Get a Single Note
app.get("/api/notes/:id", (req, res) => {
    try {
        const noteId = getValidNoteId(req.params.id);

        if (!noteId) {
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
        const noteId = getValidNoteId(req.params.id);
        const { title, content } = req.body;

        if (!noteId) {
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
        note.updatedAt = now();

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


// UPDATE - Toggle Favorite Status
app.patch("/api/notes/:id/favorite", (req, res) => {
    try {
        const noteId = getValidNoteId(req.params.id);

        if (!noteId) {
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

        note.isFavorite = !note.isFavorite;
        note.updatedAt = now();

        res.status(200).json({
            message: "Favorite status updated successfully",
            note: note
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update favorite status"
        });
    }
});


// DELETE - Delete an Existing Note
app.delete("/api/notes/:id", (req, res) => {
    try {
        const noteId = getValidNoteId(req.params.id);

        if (!noteId) {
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


// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


// Handle errors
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
    console.log(`NOTEFLOW running on http://localhost:${PORT}`);
});
