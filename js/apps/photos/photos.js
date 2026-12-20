/* =========================================
   HISAE OS — PHOTOS APP
   Velvet Archive
========================================= */

import { photos, photoAlbums } from "./photosData.js";


export function renderPhotos(container) {

    let currentAlbum = "all";
    let searchQuery = "";
    let currentPhotoIndex = 0;
    let activePhotos = [];
    let viewerOpen = false;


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
                    >
                        ← Back to Library
                    </button>

                    <span class="photos-viewer-filename"></span>

                    <button
                        class="photos-viewer-zoom"
                        data-action="zoom"
                    >
                        ＋ Zoom
                    </button>

                </div>

                <div class="photos-viewer-stage">

                    <button
                        class="photos-viewer-nav previous"
                        data-action="previous"
                        aria-label="Previous photo"
                    >‹</button>

                    <img
                        class="photos-viewer-image"
                        src=""
                        alt=""
                    >

                    <button
                        class="photos-viewer-nav next"
                        data-action="next"
                        aria-label="Next photo"
                    >›</button>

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

    const viewer = container.querySelector(".photos-viewer");
    const viewerImage = container.querySelector(".photos-viewer-image");


    /* =====================================
       ALBUM HELPERS
    ===================================== */

    function getAlbumPhotos(albumId) {

        if (albumId === "all") {
            return photos;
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
       DATE FORMAT
    ===================================== */

    function formatDate(dateString) {

        if (!dateString) return "";

        const date = new Date(`${dateString}T12:00:00`);

        return new Intl.DateTimeFormat("en", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(date);

    }


    /* =====================================
       RENDER GALLERY
    ===================================== */

    function render() {

        const albumPhotos = getAlbumPhotos(currentAlbum);

        const query = searchQuery.toLowerCase();

        activePhotos = albumPhotos.filter(photo => {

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

        activePhotos.sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );


        // TITLE

        title.textContent = getAlbumName(currentAlbum);

        count.textContent =
            `${activePhotos.length} ${activePhotos.length === 1 ? "photo" : "photos"}`;


        // ALBUM ACTIVE STATE

        container.querySelectorAll(".photos-album-button").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.album === currentAlbum
            );

            const albumCount = button.querySelector(".photos-album-count");

            albumCount.textContent =
                getAlbumPhotos(button.dataset.album).length;

        });


        // EMPTY STATE

        if (!activePhotos.length) {

            grid.innerHTML = `

                <div class="photos-empty">

                    <div>♡</div>

                    <h2>No photos found</h2>

                    <p>Try another search or album.</p>

                </div>

            `;

            return;

        }


        // GROUP PHOTOS BY DATE

        const groups = {};

        activePhotos.forEach(photo => {

            const date = photo.date.slice(0, 7);

            if (!groups[date]) {
                groups[date] = [];
            }

            groups[date].push(photo);

        });


        grid.innerHTML = Object.entries(groups).map(([month, groupPhotos]) => {

            const monthLabel = new Intl.DateTimeFormat("en", {
                month: "long",
                year: "numeric"
            }).format(new Date(`${month}-15T12:00:00`));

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
                            >

                                <img
                                    src="${photo.src}"
                                    alt="${photo.description || photo.name}"
                                    loading="lazy"
                                >

                                ${photo.favorite ? `
                                    <span class="photos-favorite-indicator">♥</span>
                                ` : ""}

                            </button>

                        `).join("")}

                    </div>

                </section>

            `;

        }).join("");

    }


    /* =====================================
       PHOTO VIEWER
    ===================================== */

    function openViewer(photoId) {

        const index = activePhotos.findIndex(photo => photo.id === photoId);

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

        searchQuery = "";
        searchInput.value = "";

        closeViewer();

        render();

    });


    /* =====================================
       PHOTO SELECTION
    ===================================== */

    grid.addEventListener("click", event => {

        const thumbnail = event.target.closest("[data-photo]");

        if (!thumbnail) return;

        openViewer(thumbnail.dataset.photo);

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

                button.textContent = zoomed ? "－ Zoom" : "＋ Zoom";

                break;
            }

        }

    });


    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    function handleKeyboard(event) {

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