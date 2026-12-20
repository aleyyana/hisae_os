/* =========================================
   HISAE OS — VELVET ARCHIVE FINDER
========================================= */

import { finderData, finderFavorites } from "./finderData.js";

import {
    findItem,
    getItemPath,
    searchItems,
    getFileIcon,
    getItemType
} from "./finderUtils.js";

import { renderTextReader } from "./viewers/textReader.js";
import { renderPhotoViewer } from "./viewers/photoViewer.js";



/* =========================================
   FILE HELPERS
========================================= */

const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"];
const TEXT_EXTENSIONS = ["txt", "md"];


function isImage(item) {
    return IMAGE_EXTENSIONS.includes(
        (item.extension || "").toLowerCase()
    );
}


function getFinderItemVisual(item) {

    if (isImage(item) && item.src) {
        return `
            <div class="finder-item-icon">
                <img
                    class="finder-item-thumbnail"
                    src="${item.src}"
                    alt=""
                    loading="lazy"
                >
            </div>
        `;
    }

    return `
        <div class="finder-item-icon">
            <span>${getFileIcon(item)}</span>
        </div>
    `;
}


/* =========================================
   MAIN FINDER
========================================= */

export function renderFinder(container) {

    let currentFolder = "home";
    let viewMode = "grid";
    let searchQuery = "";

    let history = ["home"];
    let historyIndex = 0;


    /* =====================================
       MAIN INTERFACE
    ===================================== */

    container.innerHTML = `

        <div class="finder">

            <aside class="finder-sidebar">

                <div class="finder-sidebar-heading">
                    Favorites
                </div>

                <nav class="finder-favorites">

                    ${finderFavorites.map(item => `
                        <button
                            class="finder-sidebar-item"
                            data-folder="${item.id}"
                        >
                            <span class="finder-sidebar-icon">
                                ${item.icon}
                            </span>

                            <span>${item.name}</span>
                        </button>
                    `).join("")}

                </nav>

                <div class="finder-sidebar-divider"></div>

                <div class="finder-sidebar-heading">
                    Locations
                </div>

                <button
                    class="finder-sidebar-item finder-location active"
                    data-folder="home"
                >
                    <span class="finder-sidebar-icon">▣</span>
                    <span>Hisae's MacBook</span>
                </button>

                <div class="finder-sidebar-footer">
                    Velvet Archive ♡
                </div>

            </aside>


            <main class="finder-main">

                <div class="finder-toolbar">

                    <div class="finder-navigation">

                        <button
                            class="finder-nav-button"
                            data-action="back"
                            aria-label="Go back"
                        >‹</button>

                        <button
                            class="finder-nav-button"
                            data-action="forward"
                            aria-label="Go forward"
                        >›</button>

                    </div>

                    <div class="finder-location-title">
                        <span class="finder-current-title">Home</span>
                        <span class="finder-item-count"></span>
                    </div>

                    <div class="finder-toolbar-actions">

                        <button
                            class="finder-view-button active"
                            data-view="grid"
                            aria-label="Grid view"
                        >▦</button>

                        <button
                            class="finder-view-button"
                            data-view="list"
                            aria-label="List view"
                        >☷</button>

                    </div>

                    <div class="finder-search">

                        <span>⌕</span>

                        <input
                            type="search"
                            class="finder-search-input"
                            placeholder="Search..."
                            aria-label="Search files"
                        >

                    </div>

                </div>


                <div class="finder-breadcrumb"></div>


                <section class="finder-content">

                    <div class="finder-items"></div>

                </section>


                <footer class="finder-statusbar">
                    <span class="finder-status-text"></span>
                    <span>Velvet Archive</span>
                </footer>

            </main>

        </div>

        <div class="finder-preview" hidden></div>

    `;


    /* =====================================
       ELEMENT REFERENCES
    ===================================== */

    const itemsContainer = container.querySelector(".finder-items");
    const searchInput = container.querySelector(".finder-search-input");
    const breadcrumb = container.querySelector(".finder-breadcrumb");
    const preview = container.querySelector(".finder-preview");


    /* =====================================
       PREVIEW / VIEWER
    ===================================== */

    function closePreview() {

        preview.hidden = true;
        preview.replaceChildren();

    }


    function openFile(item) {

        if (!item || item.type !== "file") return;

        const extension = (item.extension || "").toLowerCase();

        const closeViewer = () => {
            closePreview();
        };


        // TEXT READER

        if (TEXT_EXTENSIONS.includes(extension)) {

            renderTextReader(item, preview, closeViewer);

            return;
        }


        // PHOTO VIEWER

        if (IMAGE_EXTENSIONS.includes(extension)) {

            const parent = findItem(currentFolder);

            const images = (parent?.children || []).filter(file =>
                file.type === "file" &&
                isImage(file) &&
                file.src
            );

            renderPhotoViewer(item, images, preview, closeViewer);

            return;
        }


        // PDF VIEWER

        if (extension === "pdf") {

            if (!item.src) {
                showUnsupportedPreview(item);
                return;
            }

            renderPDFViewer(item, preview, closeViewer);

            return;
        }


        // OTHER FILES

        showUnsupportedPreview(item);

    }


    function showUnsupportedPreview(item) {

        preview.hidden = false;

        const message = document.createElement("div");
        message.className = "finder-preview-message";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = "Preview unavailable for this file type.";

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "viewer-close";
        closeButton.textContent = "← Back";

        closeButton.addEventListener("click", closePreview);

        message.append(title, description, closeButton);

        preview.replaceChildren(message);

    }


    /* =====================================
       NAVIGATION
    ===================================== */

    function navigateTo(folderId, addHistory = true) {

        const folder = findItem(folderId);

        if (!folder || folder.type !== "folder") return;

        currentFolder = folderId;
        searchQuery = "";

        searchInput.value = "";

        if (addHistory) {

            history = history.slice(0, historyIndex + 1);

            history.push(folderId);

            historyIndex = history.length - 1;

        }

        closePreview();

        render();

    }


    function goBack() {

        if (historyIndex <= 0) return;

        historyIndex--;

        currentFolder = history[historyIndex];

        searchInput.value = "";
        searchQuery = "";

        closePreview();

        render();

    }


    function goForward() {

        if (historyIndex >= history.length - 1) return;

        historyIndex++;

        currentFolder = history[historyIndex];

        searchInput.value = "";
        searchQuery = "";

        closePreview();

        render();

    }


    /* =====================================
       MAIN RENDER
    ===================================== */

    function render() {

        const folder = findItem(currentFolder);

        if (!folder) return;

        const isSearching = searchQuery.length > 0;

        const visibleItems = isSearching
            ? searchItems(searchQuery)
            : (folder.children || []);


        const sortedItems = [...visibleItems].sort((a, b) => {

            if (a.type !== b.type) {
                return a.type === "folder" ? -1 : 1;
            }

            return a.name.localeCompare(b.name);

        });


        // TITLE

        container.querySelector(".finder-current-title").textContent =
            isSearching ? "Search Results" : folder.name;

        container.querySelector(".finder-item-count").textContent =
            `${sortedItems.length} items`;


        // BREADCRUMB

        renderBreadcrumb();


        // SIDEBAR

        container.querySelectorAll(".finder-sidebar-item").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.folder === currentFolder
            );

        });


        // VIEW BUTTONS

        container.querySelectorAll(".finder-view-button").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.view === viewMode
            );

        });


        // CONTENT

        itemsContainer.className = `finder-items finder-${viewMode}`;

        if (!sortedItems.length) {

            itemsContainer.innerHTML = `

                <div class="finder-empty">

                    <div class="finder-empty-icon">
                        ${isSearching ? "⌕" : "♡"}
                    </div>

                    <h3>
                        ${isSearching
                            ? "No results found"
                            : "This folder is empty"}
                    </h3>

                    <p>
                        ${isSearching
                            ? "Try another search."
                            : "Nothing here just yet."}
                    </p>

                </div>

            `;

        } else {

            itemsContainer.innerHTML = viewMode === "grid"
                ? renderGrid(sortedItems)
                : renderList(sortedItems);

        }


        // STATUS BAR

        container.querySelector(".finder-status-text").textContent =
            `${sortedItems.length} ${sortedItems.length === 1 ? "item" : "items"}`;


        // NAVIGATION BUTTONS

        container.querySelector('[data-action="back"]').disabled =
            historyIndex <= 0;

        container.querySelector('[data-action="forward"]').disabled =
            historyIndex >= history.length - 1;

    }


    /* =====================================
       GRID VIEW
    ===================================== */

    function renderGrid(items) {

        return items.map(item => {

            const imageClass = isImage(item) && item.src
                ? "is-image"
                : "";

            return `

                <button
                    class="finder-grid-item ${imageClass}"
                    data-item="${item.id}"
                    data-type="${item.type}"
                    title="${item.name}"
                >

                    <span class="finder-grid-icon">
                        ${getFinderItemVisual(item)}
                    </span>

                    <span class="finder-grid-name">
                        ${item.name}
                    </span>

                </button>

            `;

        }).join("");

    }


    /* =====================================
       LIST VIEW
    ===================================== */

    function renderList(items) {

        return `

            <div class="finder-list-header">

                <span>Name</span>
                <span>Kind</span>
                <span>Modified</span>
                <span>Size</span>

            </div>


            ${items.map(item => {

                const imageClass = isImage(item) && item.src
                    ? "is-image"
                    : "";

                return `

                    <button
                        class="finder-list-item ${imageClass}"
                        data-item="${item.id}"
                        data-type="${item.type}"
                    >

                        <span class="finder-list-name">

                            <span class="finder-list-icon">
                                ${getFinderItemVisual(item)}
                            </span>

                            <span>${item.name}</span>

                        </span>

                        <span>${getItemType(item)}</span>

                        <span>${item.modified || "—"}</span>

                        <span>${item.size || "—"}</span>

                    </button>

                `;

            }).join("")}

        `;

    }


    /* =====================================
       BREADCRUMB
    ===================================== */

    function renderBreadcrumb() {

        const path = getItemPath(currentFolder) || [];

        breadcrumb.innerHTML = path.map((item, index) => `

            <button
                class="finder-breadcrumb-item"
                data-folder="${item.id}"
            >
                ${item.name}
            </button>

            ${index < path.length - 1
                ? '<span class="finder-breadcrumb-separator">/</span>'
                : ''}

        `).join("");

    }


    /* =====================================
       ITEM INTERACTIONS
    ===================================== */

    itemsContainer.addEventListener("dblclick", event => {

        const itemElement = event.target.closest("[data-item]");

        if (!itemElement) return;

        const item = findItem(itemElement.dataset.item);

        if (!item) return;

        if (item.type === "folder") {

            navigateTo(item.id);

        } else if (item.type === "file") {

            openFile(item);

        }

    });


    itemsContainer.addEventListener("click", event => {

        const itemElement = event.target.closest("[data-item]");

        if (!itemElement) return;

        itemsContainer.querySelectorAll(".selected").forEach(element => {
            element.classList.remove("selected");
        });

        itemElement.classList.add("selected");

    });


    /* =====================================
       SIDEBAR + BREADCRUMB
    ===================================== */

    container.addEventListener("click", event => {

        const folderButton = event.target.closest("[data-folder]");

        if (!folderButton) return;

        navigateTo(folderButton.dataset.folder);

    });


    /* =====================================
       TOOLBAR ACTIONS
    ===================================== */

    container.addEventListener("click", event => {

        const actionButton = event.target.closest("[data-action]");

        if (!actionButton) return;

        switch (actionButton.dataset.action) {

            case "back":
                goBack();
                break;

            case "forward":
                goForward();
                break;

            case "close-preview":
                closePreview();
                break;

        }

    });


    /* =====================================
       VIEW MODE
    ===================================== */

    container.querySelectorAll("[data-view]").forEach(button => {

        button.addEventListener("click", () => {

            viewMode = button.dataset.view;

            render();

        });

    });


    /* =====================================
       SEARCH
    ===================================== */

    searchInput.addEventListener("input", () => {

        searchQuery = searchInput.value.trim();

        closePreview();

        render();

    });


    /* =====================================
       INITIAL RENDER
    ===================================== */

    render();

}