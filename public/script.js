
const notesContainer = document.getElementById("notesContainer");
const newNoteBtn = document.getElementById("newNoteBtn");
const noteModal = document.getElementById("noteModal");
const closeModal = document.getElementById("closeModal");
const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const modalTitle = document.getElementById("modalTitle");
const searchInput = document.getElementById("searchInput");

const API_URL = "/api/notes";

let notes = [];
let editingNoteId = null;
let currentView = "all";


// NAVIGATION ELEMENTS
const navItems = document.querySelectorAll(".nav-item");
const notesHeading = document.querySelector(".notes-header h2");
const notesDescription = document.querySelector(".notes-header p");


// LOAD NOTES FROM API
async function loadNotes() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load notes");
        }

        const data = await response.json();
        notes = data.notes;

        displayCurrentView();

        return true;

    } catch (error) {
        notesContainer.innerHTML =
            '<p class="empty-state">Unable to load notes. Please try again.</p>';

        console.error("Load Error:", error);

        return false;
    }
}


// GET NOTES BASED ON CURRENT VIEW
function getCurrentNotes() {
    if (currentView === "favorites") {
        return notes.filter(note => note.isFavorite);
    }

    if (currentView === "recent") {
        return [...notes].sort(
            (a, b) =>
                new Date(b.updatedAt) - new Date(a.updatedAt)
        );
    }

    return notes;
}


// DISPLAY CURRENT VIEW AND SEARCH RESULTS
function displayCurrentView() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const currentNotes = getCurrentNotes();

    const filteredNotes = currentNotes.filter(note => {
        return (
            note.title.toLowerCase().includes(searchTerm) ||
            note.content.toLowerCase().includes(searchTerm)
        );
    });

    displayNotes(filteredNotes);
}


// DISPLAY NOTES
function displayNotes(noteList) {
    notesContainer.innerHTML = "";

    if (!noteList || noteList.length === 0) {
        notesContainer.innerHTML =
            '<p class="empty-state">No notes found. Create your first note!</p>';
        return;
    }

    noteList.forEach(note => {
        const card = document.createElement("article");
        card.className = "note-card";

        // NOTE TITLE
        const title = document.createElement("h3");
        title.textContent = note.title;

        // FAVORITE BUTTON
        const favoriteButton = document.createElement("button");
        favoriteButton.className = "favorite-btn";
        favoriteButton.textContent = note.isFavorite ? "★" : "☆";
        favoriteButton.title = note.isFavorite
            ? "Remove from Favorites"
            : "Add to Favorites";
        favoriteButton.setAttribute(
            "aria-label",
            favoriteButton.title
        );

        if (note.isFavorite) {
            favoriteButton.classList.add("active");
        }

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(note.id);
        });

        // NOTE CONTENT
        const content = document.createElement("p");
        content.textContent = note.content;

        // ACTION BUTTONS
        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editNote(note.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteNote(note.id));

        actions.append(editButton, deleteButton);

        card.append(favoriteButton, title, content, actions);

        notesContainer.appendChild(card);
    });
}


// SWITCH BETWEEN ALL, FAVORITES AND RECENT
navItems.forEach(item => {
    item.addEventListener("click", event => {
        event.preventDefault();

        navItems.forEach(nav => nav.classList.remove("active"));

        item.classList.add("active");

        const selectedView = item.dataset.view;

        if (!selectedView) {
            return;
        }

        currentView = selectedView;

        searchInput.value = "";

        if (currentView === "favorites") {
            notesHeading.textContent = "Favorites";
            notesDescription.textContent = "Your favorite notes, all in one place.";
        } else if (currentView === "recent") {
            notesHeading.textContent = "Recent";
            notesDescription.textContent = "Your recently created and updated notes.";
        } else {
            notesHeading.textContent = "All Notes";
            notesDescription.textContent = "Your thoughts, all in one place.";
        }

        displayCurrentView();
    });
});


// TOGGLE FAVORITE STATUS
async function toggleFavorite(id) {
    try {
        const response = await fetch(
            `${API_URL}/${id}/favorite`,
            {
                method: "PATCH"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to update favorite"
            );
        }

        await loadNotes();

    } catch (error) {
        alert(error.message);
        console.error("Favorite Error:", error);
    }
}


// OPEN CREATE NOTE MODAL
newNoteBtn.addEventListener("click", () => {
    editingNoteId = null;

    noteForm.reset();

    modalTitle.textContent = "Create a Note";

    noteModal.classList.add("show");
});


// CLOSE MODAL
closeModal.addEventListener("click", closeNoteModal);

noteModal.addEventListener("click", event => {
    if (event.target === noteModal) {
        closeNoteModal();
    }
});

function closeNoteModal() {
    noteModal.classList.remove("show");

    noteForm.reset();

    editingNoteId = null;
}


// CREATE OR UPDATE NOTE
noteForm.addEventListener("submit", async event => {
    event.preventDefault();

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please enter both title and content.");
        return;
    }

    const noteData = {
        title,
        content
    };

    const isEditing = editingNoteId !== null;

    try {
        const response = await fetch(
            isEditing
                ? `${API_URL}/${editingNoteId}`
                : API_URL,
            {
                method: isEditing ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(noteData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to save note"
            );
        }

        closeNoteModal();

        await loadNotes();

        alert(
            isEditing
                ? "Note updated successfully!"
                : "Note created successfully!"
        );

    } catch (error) {
        alert(error.message);
        console.error("Save Error:", error);
    }
});


// EDIT NOTE
function editNote(id) {
    const note = notes.find(item => item.id === id);

    if (!note) {
        return;
    }

    editingNoteId = id;

    noteTitle.value = note.title;
    noteContent.value = note.content;

    modalTitle.textContent = "Edit Note";

    noteModal.classList.add("show");
}


// DELETE NOTE
async function deleteNote(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to delete note"
            );
        }

        await loadNotes();

        alert("Note deleted successfully!");

    } catch (error) {
        alert(error.message);
        console.error("Delete Error:", error);
    }
}


// SEARCH NOTES
searchInput.addEventListener("input", () => {
    displayCurrentView();
});


// LOAD NOTES WHEN PAGE OPENS
loadNotes();
