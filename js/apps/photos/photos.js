
/* =========================================
   HISAE OS — PHOTOS APP
   Velvet Archive
========================================= */

import { photos, photoAlbums } from "./photosData.js";


export function renderPhotos(container) {

    /* =====================================
       STATE
    ===================================== */

    let currentAlbum = "all";
    let searchQuery = "";
    let selectedMemoryYear = null;

    let currentPhotoIndex = 0;
    let activePhotos = [];
    let viewerOpen = false;


    /* =====================================
       ALBUM HELPERS
    ===================================== */

    function getAlbumPhotos(albumId) {

        if (albumId === "all") {
            return [...photos];
        }

        if (albumId === "favorites") {
            return photos.filter(photo => photo.favorite);
        }

        return photos.filter(photo => photo.album === albumId);
    }


    function getAlbumName(albumId) {

        return photoAlbums.find(album => album.id === albumId)?.name
            || "Library";

    }


    /* =====================================
       MEMORY HELPERS
    ===================================== */

    function getMemoryYears() {

        return [...new Set(
            photos
                .filter(photo =>
                    photo.album === "memories" &&
                    photo.date &&
                    !Number.isNaN(new Date(photo.date).getTime())
                )
                .map(photo => new Date(photo.date).getFullYear())
        )].sort((a, b) => b - a);

    }


    function getMemoryPhotos(year) {

        return photos
            .filter(photo =>
                photo.album === "memories" &&
                new Date(photo.date).getFullYear() === Number(year)
            )
            .sort((a, b) =>
                new Date(b.date) - new Date(a.date)
            );

    }


    function renderMemoryYears() {

        const years = getMemoryYears();

        if (!years.length) {
            return `
                <div class="photos-empty">
                    <div>♡</div>
                    <h2>No memories yet</h2>
                    <p>There are no archived memories here.</p>
                </div>
            `;
        }

        return `
            <div class="memories-years">

                ${years.map(year => {

                    const yearPhotos = getMemoryPhotos(year);
                    const cover = yearPhotos[0];

                    return `
                        <button
                            class="memories-year-card"
                            data-memory-year="${year}"
                            type="button"
                        >

                            <div class="memories-year-cover">

                                <img
                                    src="${cover.src}"
                                    alt=""
                                    loading="lazy"
                                >

                                <span class="memories-year-count">
                                    ${yearPhotos.length}
                                    ${yearPhotos.length === 1 ? "photo" : "photos"}
                                </span>

                            </div>

                            <div class="memories-year-info">

                                <h3>${year}</h3>

                                <span>View memories →</span>

                            </div>

                        </button>
                    `;

                }).join("")}

            </div>
        `;

    }


    /* =====================================
       DATE FORMAT
    ===================================== */

    function formatDate(dateString) {

        if (!dateString) return "";

        const date = new Date(`${dateString}T12:00:00`);

        if (Number.isNaN(date.getTime())) return "";

        return new Intl.DateTimeFormat("en", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(date);

    }


    function formatMonth(dateString) {

        const date = new Date(`${dateString}-15T12:00:00`);

        return new Intl.DateTimeFormat("en", {
            month: "long",
            year: "numeric"
        }).format(date);

    }


    /* =====================================
       MAIN INTERFACE
    ===================================== */

    container.innerHTML = `

        <div class="photos-app">

            <aside class="photos-sidebar">

                <div class="photos-sidebar-header">
                    <span class="photos-app-icon">✿</span>
                    <span>Photos</span>
                </div>

                <div class="photos-sidebar-label">
                    LIBRARY
                </div>

                <nav class="photos-albums">

                    ${photoAlbums.map(album => `

                        <button
                            class="photos-album-button"
                            data-album="${album.id}"
                            type="button"
                        >

                            <span class="photos-album-icon">
                                ${album.icon}
                            </span>

                            <span>${album.name}</span>

                            <span class="photos-album-count">
                                ${getAlbumPhotos(album.id).length}
                            </span>

                        </button>

                    `).join("")}

                </nav>

                <div class="photos-sidebar-footer">
                    Velvet Archive ♡
                </div>

            </aside>


            <main class="photos-main">

                <header class="photos-toolbar">

                    <div class="photos-heading">

                        <button
                            class="memories-back-button"
                            type="button"
                            hidden
                        >
                            ← All years
                        </button>

                        <h1 class="photos-title">Library</h1>

                        <span class="photos-count"></span>

                    </div>

                    <div class="photos-search">

                        <span>⌕</span>

                        <input
                            type="search"
                            class="photos-search-input"
                            placeholder="Search photos..."
                            aria-label="Search photos"
                        >

                    </div>

                </header>


                <section class="photos-content">

                    <div class="photos-grid"></div>

                </section>

            </main>


            <div class="photos-viewer" hidden>

                <div class="photos-viewer-toolbar">

                    <button
                        class="photos-viewer-back"
                        data-action="close-viewer"
                        type="button"
                    >
                        ← Back to Library
                    </button>

                    <span class="photos-viewer-filename"></span>

                    <button
                        class="photos-viewer-zoom"
                        data-action="zoom"
                        type="button"
                    >
                        ＋ Zoom
                    </button>

                </div>


                <div class="photos-viewer-stage">

                    <button
                        class="photos-viewer-nav previous"
                        data-action="previous"
                        aria-label="Previous photo"
                        type="button"
                    >
                        ‹
                    </button>

                    <img
                        class="photos-viewer-image"
                        src=""
                        alt=""
                    >

                    <button
                        class="photos-viewer-nav next"
                        data-action="next"
                        aria-label="Next photo"
                        type="button"
                    >
                        ›
                    </button>

                </div>


                <div class="photos-viewer-details">

                    <div>
                        <h2 class="photos-viewer-caption"></h2>
                        <p class="photos-viewer-description"></p>
                    </div>

                    <div class="photos-viewer-metadata">
                        <span class="photos-viewer-date"></span>
                        <span class="photos-viewer-location"></span>
                        <span class="photos-viewer-counter"></span>
                    </div>

                </div>

            </div>

        </div>

    `;


    /* =====================================
       ELEMENT REFERENCES
    ===================================== */

    const grid = container.querySelector(".photos-grid");

    const title = container.querySelector(".photos-title");
    const count = container.querySelector(".photos-count");

    const searchInput = container.querySelector(".photos-search-input");

    const backButton = container.querySelector(".memories-back-button");

    const viewer = container.querySelector(".photos-viewer");
    const viewerImage = container.querySelector(".photos-viewer-image");


    /* =====================================
       RENDER PHOTO GROUPS
    ===================================== */

    function renderPhotoGroups(photoList) {

        if (!photoList.length) {

            return `
                <div class="photos-empty">

                    <div>♡</div>

                    <h2>No photos found</h2>

                    <p>Try another search or album.</p>

                </div>
            `;

        }


        const groups = {};

        photoList.forEach(photo => {

            const month = photo.date
                ? photo.date.slice(0, 7)
                : "Unknown";

            if (!groups[month]) {
                groups[month] = [];
            }

            groups[month].push(photo);

        });


        return Object.entries(groups)
            .sort((a, b) => b[0].localeCompare(a[0]))
            .map(([month, groupPhotos]) => {

                const monthLabel = month === "Unknown"
                    ? "Undated"
                    : formatMonth(month);

                return `

                    <section class="photos-month-group">

                        <div class="photos-month-heading">
                            ${monthLabel}
                        </div>

                        <div class="photos-month-grid">

                            ${groupPhotos.map(photo => `

                                <button
                                    class="photos-thumbnail"
                                    data-photo="${photo.id}"
                                    title="${photo.caption || photo.name}"
                                    type="button"
                                >

                                    <img
                                        src="${photo.src}"
                                        alt="${photo.description || photo.name}"
                                        loading="lazy"
                                    >

                                    ${photo.favorite ? `
                                        <span class="photos-favorite-indicator">
                                            ♥
                                        </span>
                                    ` : ""}

                                </button>

                            `).join("")}

                        </div>

                    </section>

                `;

            }).join("");

    }


    /* =====================================
       RENDER GALLERY
    ===================================== */

    function render() {

        const albumPhotos = getAlbumPhotos(currentAlbum);

        const query = searchQuery.toLowerCase();


        // Filter photos by search

        let filteredPhotos = albumPhotos.filter(photo => {

            const searchable = [
                photo.name,
                photo.caption,
                photo.description,
                photo.location,
                getAlbumName(photo.album)
            ].join(" ").toLowerCase();

            return searchable.includes(query);

        });


        // Sort newest first

        filteredPhotos.sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );


        // Memories navigation

        const isMemories = currentAlbum === "memories";
        const isYearSelected = isMemories && selectedMemoryYear !== null;

        backButton.hidden = !isYearSelected;


        // Title

        if (isYearSelected) {

            title.textContent = selectedMemoryYear;

        } else {

            title.textContent = getAlbumName(currentAlbum);

        }


        // Album active state

        container.querySelectorAll(".photos-album-button").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.album === currentAlbum
            );

            const albumCount = button.querySelector(".photos-album-count");

            albumCount.textContent =
                getAlbumPhotos(button.dataset.album).length;

        });


        // Memories landing page

        if (isMemories && !isYearSelected && !query) {

            activePhotos = [];

            count.textContent = `${getMemoryYears().length} years`;

            grid.innerHTML = renderMemoryYears();

            return;

        }


        // Memories selected year

        if (isYearSelected) {

            filteredPhotos = getMemoryPhotos(selectedMemoryYear)
                .filter(photo => {

                    const searchable = [
                        photo.name,
                        photo.caption,
                        photo.description,
                        photo.location
                    ].join(" ").toLowerCase();

                    return searchable.includes(query);

                });

        }


        // Search across all memories when no year is selected

        activePhotos = filteredPhotos;


        count.textContent =
            `${activePhotos.length} ${activePhotos.length === 1 ? "photo" : "photos"}`;


        // Render photo gallery

        grid.innerHTML = renderPhotoGroups(activePhotos);

    }


    /* =====================================
       PHOTO VIEWER
    ===================================== */

    function openViewer(photoId) {

        const index = activePhotos.findIndex(
            photo => photo.id === photoId
        );

        if (index < 0) return;

        currentPhotoIndex = index;
        viewerOpen = true;

        updateViewer();

        viewer.hidden = false;

    }


    function updateViewer() {

        const photo = activePhotos[currentPhotoIndex];

        if (!photo) return;


        viewerImage.src = photo.src;
        viewerImage.alt = photo.description || photo.name;

        viewerImage.classList.remove("zoomed");


        container.querySelector(".photos-viewer-filename").textContent =
            photo.name;

        container.querySelector(".photos-viewer-caption").textContent =
            photo.caption || photo.name;

        container.querySelector(".photos-viewer-description").textContent =
            photo.description || "";

        container.querySelector(".photos-viewer-date").textContent =
            formatDate(photo.date);

        container.querySelector(".photos-viewer-location").textContent =
            photo.location || "";

        container.querySelector(".photos-viewer-counter").textContent =
            `${currentPhotoIndex + 1} / ${activePhotos.length}`;


        container.querySelector('[data-action="previous"]').disabled =
            currentPhotoIndex === 0;

        container.querySelector('[data-action="next"]').disabled =
            currentPhotoIndex === activePhotos.length - 1;

        container.querySelector('[data-action="zoom"]').textContent =
            "＋ Zoom";

    }


    function closeViewer() {

        viewerOpen = false;
        viewer.hidden = true;

        viewerImage.src = "";
        viewerImage.classList.remove("zoomed");

    }


    function previousPhoto() {

        if (currentPhotoIndex <= 0) return;

        currentPhotoIndex--;

        updateViewer();

    }


    function nextPhoto() {

        if (currentPhotoIndex >= activePhotos.length - 1) return;

        currentPhotoIndex++;

        updateViewer();

    }


    /* =====================================
       ALBUM NAVIGATION
    ===================================== */

    container.querySelector(".photos-albums").addEventListener("click", event => {

        const button = event.target.closest("[data-album]");

        if (!button) return;

        currentAlbum = button.dataset.album;

        selectedMemoryYear = null;

        searchQuery = "";
        searchInput.value = "";

        closeViewer();

        render();

    });


    /* =====================================
       MEMORY YEAR NAVIGATION
    ===================================== */

    grid.addEventListener("click", event => {

        const yearCard = event.target.closest("[data-memory-year]");

        if (yearCard) {

            selectedMemoryYear = Number(yearCard.dataset.memoryYear);

            render();

            return;

        }


        const thumbnail = event.target.closest("[data-photo]");

        if (thumbnail) {

            openViewer(thumbnail.dataset.photo);

        }

    });


    backButton.addEventListener("click", () => {

        selectedMemoryYear = null;

        searchQuery = "";
        searchInput.value = "";

        closeViewer();

        render();

    });


    /* =====================================
       SEARCH
    ===================================== */

    searchInput.addEventListener("input", () => {

        searchQuery = searchInput.value.trim();

        closeViewer();

        render();

    });


    /* =====================================
       VIEWER ACTIONS
    ===================================== */

    viewer.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;


        switch (button.dataset.action) {

            case "close-viewer":

                closeViewer();

                break;


            case "previous":

                previousPhoto();

                break;


            case "next":

                nextPhoto();

                break;


            case "zoom": {

                const zoomed = viewerImage.classList.toggle("zoomed");

                button.textContent = zoomed
                    ? "－ Zoom"
                    : "＋ Zoom";

                break;

            }

        }

    });


    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    function handleKeyboard(event) {

        // Remove the listener if this app instance has been removed.

        if (!container.isConnected) {

            document.removeEventListener("keydown", handleKeyboard);

            return;

        }

        if (!viewerOpen) return;


        if (event.key === "Escape") {

            closeViewer();

        }


        if (event.key === "ArrowLeft") {

            previousPhoto();

        }


        if (event.key === "ArrowRight") {

            nextPhoto();

        }

    }


    document.addEventListener("keydown", handleKeyboard);


    /* =====================================
       INITIAL RENDER
    ===================================== */

    render();

}
