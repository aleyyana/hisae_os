
import {
    noteCategories,
    notes as desktopNotes
} from "../../apps/notes/notesData.js";

const STORAGE_KEY = "hisae-mobile-notes";

let mobileNotes = loadNotes();
let activeNoteId = null;
let searchQuery = "";
let activeCategory = "all";

function loadNotes() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : desktopNotes.map(note => ({ ...note }));
    } catch (error) {
        console.warn("Could not load mobile notes:", error);
        return desktopNotes.map(note => ({ ...note }));
    }
}

function saveNotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mobileNotes));
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getCategory(categoryId) {
    return noteCategories.find(category => category.id === categoryId)
        || { id: "personal", name: "Personal", icon: "♡" };
}

function formatNoteDate(date) {
    if (!date) return "";

    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

function getFilteredNotes() {
    return mobileNotes
        .filter(note => {
            const matchesCategory =
                activeCategory === "all" ||
                note.category === activeCategory;

            const searchable = [
                note.title,
                note.preview,
                note.content,
                getCategory(note.category).name
            ].join(" ").toLowerCase();

            return matchesCategory &&
                searchable.includes(searchQuery.toLowerCase());
        })
        .sort((a, b) => {
            if (a.pinned !== b.pinned) return b.pinned - a.pinned;
            return b.date.localeCompare(a.date);
        });
}

function renderNoteCard(note) {
    const category = getCategory(note.category);

    return `
        <button
            class="mobile-note-card"
            type="button"
            data-note-open="${escapeHTML(note.id)}"
        >
            <div class="mobile-note-card-top">
                <span>${category.icon} ${category.name}</span>
                ${note.pinned ? '<span class="mobile-note-pin">⌖</span>' : ""}
            </div>

            <strong>${escapeHTML(note.title || "Untitled")}</strong>

            <p>${escapeHTML(note.preview || "")}</p>

            <small>${formatNoteDate(note.date)}</small>
        </button>
    `;
}

function renderNotesList() {
    const filteredNotes = getFilteredNotes();
    const pinnedNotes = filteredNotes.filter(note => note.pinned);
    const otherNotes = filteredNotes.filter(note => !note.pinned);

    return `
        <section class="mobile-notes-list">

            <header class="mobile-notes-header">
                <div>
                    <span class="mobile-notes-eyebrow">HISAE'S LITTLE SPACE</span>
                    <h1>Notes</h1>
                    <p>${mobileNotes.length} little thoughts & ideas</p>
                </div>

            </header>

            <div class="mobile-notes-search">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search your notes..."
                    value="${escapeHTML(searchQuery)}"
                    data-note-search
                >
            </div>

            <nav class="mobile-notes-categories">
                <button
                    type="button"
                    data-note-category="all"
                    class="${activeCategory === "all" ? "active" : ""}"
                >All</button>

                ${noteCategories.map(category => `
                    <button
                        type="button"
                        data-note-category="${category.id}"
                        class="${activeCategory === category.id ? "active" : ""}"
                    >
                        ${category.icon} ${category.name}
                    </button>
                `).join("")}
            </nav>

            ${pinnedNotes.length ? `
                <section class="mobile-notes-section">
                    <h2><span>⌖</span> Pinned</h2>
                    <div class="mobile-notes-grid">
                        ${pinnedNotes.map(renderNoteCard).join("")}
                    </div>
                </section>
            ` : ""}

            <section class="mobile-notes-section">
                <h2>${pinnedNotes.length ? "All notes" : "Your notes"}</h2>

                <div class="mobile-notes-grid">
                    ${otherNotes.length
                        ? otherNotes.map(renderNoteCard).join("")
                        : (!pinnedNotes.length
                            ? '<p class="mobile-notes-empty">No notes here yet ♡</p>'
                            : '<p class="mobile-notes-empty">That is everything for now ♡</p>')
                    }
                </div>
            </section>

        </section>
    `;
}

function renderNoteEditor() {
    const note = mobileNotes.find(item => item.id === activeNoteId);
    if (!note) return "";

    return `
        <section class="mobile-note-editor">

            <header class="mobile-note-editor-header">
                <button type="button" data-note-back>‹</button>

                <div>
                    <button type="button" data-note-pin>
                        ${note.pinned ? "Unpin" : "Pin"}
                    </button>
                    <button type="button" data-note-save>Done</button>
                </div>
            </header>

            <div class="mobile-note-editor-meta">
                <span>${getCategory(note.category).icon}
                    ${getCategory(note.category).name}</span>
                <span>${formatNoteDate(note.date)}</span>
            </div>

            <input
                class="mobile-note-title-input"
                data-note-title
                type="text"
                placeholder="Untitled"
                value="${escapeHTML(note.title)}"
                maxlength="100"
            >

            <div
                class="mobile-note-content"
                data-note-content
                contenteditable="true"
                spellcheck="true"
                data-placeholder="Start writing..."
            >${note.content || ""}</div>

            <div class="mobile-note-editor-footer">
                <label for="mobile-note-category">Move to</label>
                <select id="mobile-note-category" data-note-category-select>
                    ${noteCategories.map(category => `
                        <option
                            value="${category.id}"
                            ${note.category === category.id ? "selected" : ""}
                        >
                            ${category.icon} ${category.name}
                        </option>
                    `).join("")}
                </select>
            </div>

        </section>
    `;
}

export function renderMobileNotes() {
    return activeNoteId
        ? renderNoteEditor()
        : renderNotesList();
}

function saveActiveNote(root) {
    const note = mobileNotes.find(item => item.id === activeNoteId);
    if (!note) return;

    const titleInput = root.querySelector("[data-note-title]");
    const content = root.querySelector("[data-note-content]");
    const categorySelect = root.querySelector("[data-note-category-select]");

    if (!titleInput || !content || !categorySelect) return;

    note.title = titleInput.value.trim() || "Untitled";
    note.content = content.innerHTML;
    note.preview = content.innerText.trim().slice(0, 100);
    note.category = categorySelect.value;
    note.date = new Date().toISOString().slice(0, 10);

    saveNotes();
}

function openNote(noteId) {
    activeNoteId = noteId;
}

function createNote() {
    const note = {
        id: `note-${Date.now()}`,
        title: "",
        category: "personal",
        date: new Date().toISOString().slice(0, 10),
        pinned: false,
        preview: "",
        content: ""
    };

    mobileNotes.unshift(note);
    activeNoteId = note.id;
    saveNotes();
}

export function handleMobileNotesClick(event, root, refresh) {
    const target = event.target;


    const noteButton = target.closest("[data-note-open]");
    if (noteButton) {
        activeNoteId = noteButton.dataset.noteOpen;
        refresh();
        return true;
    }

    if (target.closest("[data-note-back]")) {
        saveActiveNote(root);
        activeNoteId = null;
        refresh();
        return true;
    }

    if (target.closest("[data-note-save]")) {
        saveActiveNote(root);
        activeNoteId = null;
        refresh();
        return true;
    }

    if (target.closest("[data-note-pin]")) {
        const note = mobileNotes.find(item => item.id === activeNoteId);
        if (note) {
            note.pinned = !note.pinned;
            saveNotes();
            refresh();
        }
        return true;
    }

    const categoryButton = target.closest("[data-note-category]");
    if (categoryButton) {
        activeCategory = categoryButton.dataset.noteCategory;
        refresh();
        return true;
    }

    return false;
}

export function handleMobileNotesInput(event, root) {
    if (event.target.matches("[data-note-search]")) {
        searchQuery = event.target.value;
        const cursor = event.target.selectionStart;
        const refreshList = root.querySelector(".mobile-notes-list");

        if (refreshList) {
            refreshList.outerHTML = renderNotesList();
            const input = root.querySelector("[data-note-search]");
            input?.focus();
            input?.setSelectionRange(cursor, cursor);
        }
    }
}

export function resetMobileNotes() {
    activeNoteId = null;
    searchQuery = "";
    activeCategory = "all";
    mobileNotes = loadNotes();
}
