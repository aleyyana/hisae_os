
import { trashFiles } from "./trashData.js";

export function renderTrash(container) {
    let activeFilter = "all";
    let selectedFileId = trashFiles[0]?.id ?? null;
    let searchQuery = "";

    const escapeHTML = (value = "") =>
        String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);

    const formatDate = date => {
        return new Intl.DateTimeFormat("fr-BE", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(new Date(date));
    };

    const getIcon = file => {
        const icons = {
            image: "▧",
            video: "▷",
            audio: "♫",
            document: "▤"
        };
        return icons[file.type] || "◇";
    };

    const getFilteredFiles = () => {
        return trashFiles.filter(file => {
            const matchesFilter =
                activeFilter === "all" || file.type === activeFilter;

            const query = searchQuery.toLowerCase();
            const matchesSearch =
                file.name.toLowerCase().includes(query) ||
                file.originalPath.toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    };

    const renderSidebar = () => `
        <aside class="trash-sidebar">
            <div class="trash-sidebar-heading">
                <span class="trash-folder-symbol">♲</span>
                <div>
                    <strong>Trash</strong>
                    <small>Recently deleted</small>
                </div>
            </div>

            <div class="trash-sidebar-label">FILTERS</div>

            <button class="trash-filter ${activeFilter === "all" ? "active" : ""}"
                data-filter="all">
                <span>▤</span> All items
                <small>${trashFiles.length}</small>
            </button>

            <button class="trash-filter ${activeFilter === "image" ? "active" : ""}"
                data-filter="image">
                <span>▧</span> Images
            </button>

            <button class="trash-filter ${activeFilter === "document" ? "active" : ""}"
                data-filter="document">
                <span>▤</span> Documents
            </button>

            <button class="trash-filter ${activeFilter === "video" ? "active" : ""}"
                data-filter="video">
                <span>▷</span> Videos
            </button>

            <button class="trash-filter ${activeFilter === "audio" ? "active" : ""}"
                data-filter="audio">
                <span>♫</span> Audio
            </button>

            <div class="trash-sidebar-bottom">
                <div class="trash-storage-icon">♡</div>
                <strong>A little reminder</strong>
                <p>Not everything needs to stay forever.</p>
            </div>
        </aside>
    `;

    const renderList = files => {
        if (!files.length) {
            return `
                <div class="trash-empty">
                    <span>♲</span>
                    <strong>Nothing here</strong>
                    <p>No files match your search.</p>
                </div>
            `;
        }

        return files.map(file => `
            <button class="trash-file ${selectedFileId === file.id ? "selected" : ""}"
                data-file="${escapeHTML(file.id)}">
                <span class="trash-file-icon">${getIcon(file)}</span>
                <span class="trash-file-info">
                    <strong>${escapeHTML(file.name)}</strong>
                    <small>${escapeHTML(file.originalPath)}</small>
                </span>
                <span class="trash-file-date">${formatDate(file.deletedAt)}</span>
                <span class="trash-file-size">${escapeHTML(file.size)}</span>
            </button>
        `).join("");
    };

    const renderPreview = file => {
        if (!file) {
            return `
                <div class="trash-preview-empty">
                    <span>♲</span>
                    <p>Select an item to see its details.</p>
                </div>
            `;
        }

        return `
            <div class="trash-preview-content">
                <div class="trash-preview-icon">${getIcon(file)}</div>

                <h3>${escapeHTML(file.name)}</h3>
                <p class="trash-preview-description">
                    ${escapeHTML(file.description)}
                </p>

                <div class="trash-preview-divider"></div>

                <div class="trash-detail">
                    <span>File type</span>
                    <strong>${escapeHTML(file.type)}</strong>
                </div>

                <div class="trash-detail">
                    <span>File size</span>
                    <strong>${escapeHTML(file.size)}</strong>
                </div>

                <div class="trash-detail">
                    <span>Original location</span>
                    <strong>${escapeHTML(file.originalPath)}</strong>
                </div>

                <div class="trash-detail">
                    <span>Date deleted</span>
                    <strong>${formatDate(file.deletedAt)}</strong>
                </div>

                <div class="trash-readonly-note">
                    <span>♡</span>
                    This is a read-only archive.
                </div>
            </div>
        `;
    };

    const render = () => {
        const files = getFilteredFiles();
        const selectedFile = files.find(file => file.id === selectedFileId)
            || files[0]
            || null;

        if (selectedFile && selectedFileId !== selectedFile.id) {
            selectedFileId = selectedFile.id;
        }

        if (!selectedFile) selectedFileId = null;

        container.innerHTML = `
            <div class="trash-app">
                ${renderSidebar()}

                <main class="trash-main">
                    <header class="trash-header">
                        <div>
                            <span class="trash-eyebrow">ARCHIVE</span>
                            <h1>Recently Deleted</h1>
                            <p>${files.length} items in your trash</p>
                        </div>

                        <div class="trash-header-icon">♲</div>
                    </header>

                    <div class="trash-toolbar">
                        <div class="trash-search">
                            <span>⌕</span>
                            <input type="search"
                                class="trash-search-input"
                                placeholder="Search in Trash..."
                                value="${escapeHTML(searchQuery)}">
                        </div>

                        <span class="trash-readonly-label">READ ONLY</span>
                    </div>

                    <div class="trash-content">
                        <section class="trash-list-panel">
                            <div class="trash-list-heading">
                                <span>Name</span>
                                <span>Deleted</span>
                                <span>Size</span>
                            </div>
                            <div class="trash-file-list">
                                ${renderList(files)}
                            </div>
                        </section>

                        <aside class="trash-preview-panel">
                            ${renderPreview(selectedFile)}
                        </aside>
                    </div>

                    <footer class="trash-footer">
                        <span>♡ Velvet Archive</span>
                        <span>Items are displayed for viewing only.</span>
                    </footer>
                </main>
            </div>
        `;
    };

    const handleClick = event => {
        const filter = event.target.closest("[data-filter]");
        const file = event.target.closest("[data-file]");

        if (filter) {
            activeFilter = filter.dataset.filter;
            render();
        }

        if (file) {
            selectedFileId = file.dataset.file;
            render();
        }
    };

    const handleInput = event => {
        if (event.target.matches(".trash-search-input")) {
            const cursorPosition = event.target.selectionStart;
            searchQuery = event.target.value;
            render();

            const input = container.querySelector(".trash-search-input");
            input?.focus();
            input?.setSelectionRange(cursorPosition, cursorPosition);
        }
    };

    container.addEventListener("click", handleClick);
    container.addEventListener("input", handleInput);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("input", handleInput);
    };
}
