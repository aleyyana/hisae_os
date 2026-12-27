import { noteCategories } from "./notesData.js";

import {
    getNotes,
    saveNotes
} from "./notesStore.js";


export function renderNotes(container) {
    let notes = getNotes();
    let activeCategory = "all";
    let activeNoteId = notes[0]?.id ?? null;
    let searchQuery = "";
    activeNoteId = notes[0]?.id ?? null;

    const escapeHTML = (value = "") => {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    };

    const formatDate = (dateString) => {
        const date = new Date(`${dateString}T12:00:00`);

        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    };

    const getCategory = (categoryId) => {
        return noteCategories.find(
            category => category.id === categoryId
        );
    };

    const getFilteredNotes = () => {
        return notes
            .filter(note => {
                const matchesCategory =
                    activeCategory === "all" ||
                    (activeCategory === "pinned"
                        ? note.pinned
                        : note.category === activeCategory);

                const query = searchQuery.toLowerCase();

                const matchesSearch =
                    !query ||
                    note.title.toLowerCase().includes(query) ||
                    note.preview.toLowerCase().includes(query) ||
                    note.content.toLowerCase().includes(query);

                return matchesCategory && matchesSearch;
            })
            .sort((a, b) => {
                if (a.pinned !== b.pinned) {
                    return a.pinned ? -1 : 1;
                }

                return new Date(b.date) - new Date(a.date);
            });
    };

    function renderSidebar() {
        return `
            <aside class="notes-sidebar">
                <div class="notes-sidebar-heading">
                    <span class="notes-sidebar-label">YOUR LIBRARY</span>
                </div>

                <button
                    class="notes-nav-item ${activeCategory === "all" ? "active" : ""}"
                    data-category="all"
                >
                    <span class="notes-nav-icon">▤</span>
                    <span>All Notes</span>
                    <span class="notes-nav-count">${notes.length}</span>
                </button>

                <button
                    class="notes-nav-item ${activeCategory === "pinned" ? "active" : ""}"
                    data-category="pinned"
                >
                    <span class="notes-nav-icon">⌑</span>
                    <span>Pinned</span>
                    <span class="notes-nav-count">${notes.filter(n => n.pinned).length}</span>
                </button>

                <div class="notes-sidebar-divider"></div>

                <span class="notes-sidebar-label">CATEGORIES</span>

                ${noteCategories.map(category => `
                    <button
                        class="notes-nav-item ${activeCategory === category.id ? "active" : ""}"
                        data-category="${category.id}"
                    >
                        <span class="notes-nav-icon">${category.icon}</span>
                        <span>${escapeHTML(category.name)}</span>
                        <span class="notes-nav-count">
                            ${notes.filter(n => n.category === category.id).length}
                        </span>
                    </button>
                `).join("")}

                <div class="notes-sidebar-footer">
                    <span>♡</span>
                    <span>A little space for everything.</span>
                </div>
            </aside>
        `;
    }

    function renderNoteList(filteredNotes) {
        return `
            <section class="notes-list-panel">
                <div class="notes-list-header">
                    <div>
                        <span class="notes-eyebrow">YOUR COLLECTION</span>
                        <h2>
                            ${activeCategory === "all"
                                ? "All Notes"
                                : activeCategory === "pinned"
                                    ? "Pinned Notes"
                                    : escapeHTML(getCategory(activeCategory)?.name || "Notes")}
                        </h2>
                    </div>

                    <span class="notes-total">${filteredNotes.length} notes</span>
                </div>

                <div class="notes-search">
                    <span>⌕</span>
                    <input
                        type="search"
                        class="notes-search-input"
                        placeholder="Search notes..."
                        value="${escapeHTML(searchQuery)}"
                        aria-label="Search notes"
                    >
                </div>

                <div class="notes-list">
                    ${filteredNotes.length
                        ? filteredNotes.map(note => {
                            const category = getCategory(note.category);

                            return `
                                <button
                                    class="notes-list-item ${activeNoteId === note.id ? "selected" : ""}"
                                    data-note-id="${note.id}"
                                >
                                    <div class="notes-item-top">
                                        <span class="notes-item-title">
                                            ${escapeHTML(note.title)}
                                        </span>
                                        ${note.pinned
                                            ? '<span class="notes-pin">⌑</span>'
                                            : ""}
                                    </div>

                                    <span class="notes-item-date">
                                        ${formatDate(note.date)}
                                    </span>

                                    <span class="notes-item-preview">
                                        ${escapeHTML(note.preview)}
                                    </span>

                                    <span class="notes-item-category">
                                        <span class="notes-category-dot ${escapeHTML(note.category)}"></span>
                                        ${escapeHTML(category?.name || "Other")}
                                    </span>
                                </button>
                            `;
                        }).join("")
                        : `
                            <div class="notes-no-results">
                                <span>♡</span>
                                <p>No notes found.</p>
                            </div>
                        `
                    }
                </div>
            </section>
        `;
    }

    function renderNoteViewer(filteredNotes) {
        const note = filteredNotes.find(item => item.id === activeNoteId);
        
        if (!note) {
            return `
                <section class="notes-viewer notes-viewer-empty">
                    <span>✧</span>
                    <p>Select a note to read</p>
                </section>
            `;
        }

        const category = getCategory(note.category);

        return `
            <section class="notes-viewer">
                <div class="notes-viewer-toolbar">
                    <span class="notes-viewer-category">
                        <span class="notes-category-dot ${escapeHTML(note.category)}"></span>
                        ${escapeHTML(category?.name || "Other")}
                    </span>

                    ${note.pinned
                        ? '<span class="notes-viewer-pinned">⌑ Pinned</span>'
                        : ""}
                </div>

                <article class="notes-document">
                    <h1>${escapeHTML(note.title)}</h1>

                    <div class="notes-document-date">
                        Last updated ${formatDate(note.date)}
                    </div>

                    <div class="notes-document-divider"></div>

                    <div class="notes-document-content">
                        ${note.content}
                    </div>
                </article>

                <div class="notes-viewer-footer">
                    <span>♡</span>
                    <span>Made with a little love</span>
                </div>
            </section>
        `;
    }

    function render() {
        const filteredNotes = getFilteredNotes();

        if (!filteredNotes.some(note => note.id === activeNoteId)) {
            activeNoteId = filteredNotes[0]?.id ?? null;
        }

        container.innerHTML = `
            <div class="notes-app">
                ${renderSidebar()}
                ${renderNoteList(filteredNotes)}
                ${renderNoteViewer(filteredNotes)}
            </div>
        `;
    }

    function handleClick(event) {
        const categoryButton = event.target.closest("[data-category]");

        if (categoryButton) {
            activeCategory = categoryButton.dataset.category;
            render();
            return;
        }

        const noteButton = event.target.closest("[data-note-id]");

        if (noteButton) {
            activeNoteId = noteButton.dataset.noteId;
            render();
        }
    }

    function handleSearch(event) {
        if (!event.target.matches(".notes-search-input")) return;

        const cursorPosition = event.target.selectionStart;
        searchQuery = event.target.value;

        render();

        const newInput = container.querySelector(".notes-search-input");

        if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(cursorPosition, cursorPosition);
        }
    }

function handleNotesUpdate() {
    notes = getNotes();

    if (!notes.some(note => note.id === activeNoteId)) {
        activeNoteId = notes[0]?.id ?? null;
    }

    render();
    }

    window.addEventListener("hisae:notes-updated", handleNotesUpdate);

    container.addEventListener("click", handleClick);
    container.addEventListener("input", handleSearch);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("input", handleSearch);
        window.removeEventListener(
            "hisae:notes-updated",
            handleNotesUpdate
        );
    };
}
