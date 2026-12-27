
/* =========================================
   HISAE OS — MOBILE PHOTOS
   Velvet Archive
========================================= */

import {
    photos,
    photoAlbums
} from "../../apps/photos/photosData.js";


/* =========================================
   STATE
========================================= */

let currentAlbum = "all";
let searchQuery = "";
let selectedPhotoId = null;
let selectedMemoryYear = null;


/* =========================================
   HELPERS
========================================= */

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatPhotoDate(date) {
    if (!date) return "";

    return new Date(`${date}T12:00:00`).toLocaleDateString(
        "en-US",
        {
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );
}

function getPhotoById(id) {
    return photos.find(photo => photo.id === id);
}

function getAlbumPhotos(albumId) {
    let result = [...photos];

    if (albumId === "favorites") {
        result = result.filter(photo => photo.favorite);
    } else if (albumId !== "all" && albumId !== "memories") {
        result = result.filter(photo => photo.album === albumId);
    } else if (albumId === "memories") {
        result = result.filter(photo => photo.album === "memories");
    }

    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();

        result = result.filter(photo => [
            photo.name,
            photo.caption,
            photo.description,
            photo.location,
            photo.date
        ].join(" ").toLowerCase().includes(query));
    }

    return result.sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );
}

function getMemoryYears() {
    return [...new Set(
        photos
            .filter(photo => photo.album === "memories")
            .map(photo => new Date(photo.date).getFullYear())
    )].sort((a, b) => b - a);
}

function getMemoryPhotos(year) {
    return photos
        .filter(photo =>
            photo.album === "memories" &&
            new Date(photo.date).getFullYear() === Number(year)
        )
        .sort((a, b) => new Date(b.date) - new Date(a.date));
}


/* =========================================
   PHOTO CARD
========================================= */

function renderPhotoCard(photo) {
    return `
        <button
            class="mobile-photo-card"
            data-mobile-photo-open="${escapeHTML(photo.id)}"
            aria-label="Open ${escapeHTML(photo.caption)}"
        >
            <div class="mobile-photo-card-image">
                <img
                    src="${escapeHTML(photo.src)}"
                    alt="${escapeHTML(photo.caption)}"
                    loading="lazy"
                >

                ${photo.favorite ? `
                    <span class="mobile-photo-favorite">♥</span>
                ` : ""}
            </div>
        </button>
    `;
}


/* =========================================
   ALBUM NAVIGATION
========================================= */

function renderAlbumNavigation() {
    return `
        <div class="mobile-photos-albums">
            ${photoAlbums.map(album => {
                const count = getAlbumPhotos(album.id).length;

                return `
                    <button
                        class="mobile-photos-album ${
                            currentAlbum === album.id ? "active" : ""
                        }"
                        data-mobile-photo-album="${escapeHTML(album.id)}"
                    >
                        <span class="mobile-photos-album-icon">
                            ${album.icon}
                        </span>

                        <span>${escapeHTML(album.name)}</span>

                        <small>${count}</small>
                    </button>
                `;
            }).join("")}
        </div>
    `;
}


/* =========================================
   MEMORY YEARS
========================================= */

function renderMemoryYears() {
    const years = getMemoryYears();

    if (!years.length) {
        return `
            <div class="mobile-photos-empty">
                <span>☾</span>
                <h3>No memories yet</h3>
                <p>Your archived photographs will appear here.</p>
            </div>
        `;
    }

    return `
        <div class="mobile-memory-years">
            ${years.map(year => {
                const yearPhotos = getMemoryPhotos(year);
                const cover = yearPhotos[0];

                return `
                    <button
                        class="mobile-memory-year"
                        data-mobile-memory-year="${year}"
                    >
                        <div class="mobile-memory-cover">
                            <img
                                src="${escapeHTML(cover.src)}"
                                alt=""
                                loading="lazy"
                            >
                            <span>${yearPhotos.length} photos</span>
                        </div>

                        <div class="mobile-memory-info">
                            <strong>${year}</strong>
                            <span>View memories →</span>
                        </div>
                    </button>
                `;
            }).join("")}
        </div>
    `;
}


/* =========================================
   MAIN GALLERY
========================================= */

function renderGallery() {
    const album = photoAlbums.find(item => item.id === currentAlbum);
    const albumPhotos = getAlbumPhotos(currentAlbum);

    const isMemories = currentAlbum === "memories";

    return `
        <section class="mobile-app-screen mobile-photos-screen">

            <header class="mobile-photos-header">
                <div>
                    <span class="mobile-photos-eyebrow">VELVET ARCHIVE</span>
                    <h1>${escapeHTML(album?.name || "Library")}</h1>
                    <p>${albumPhotos.length} photographs</p>
                </div>

                <span class="mobile-photos-header-icon">✿</span>
            </header>

            <div class="mobile-photos-search">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search your photos..."
                    value="${escapeHTML(searchQuery)}"
                    data-mobile-photos-search
                >
            </div>

            ${renderAlbumNavigation()}

            ${
                isMemories && !searchQuery
                    ? renderMemoryYears()
                    : `
                        <div class="mobile-photos-grid">
                            ${albumPhotos.length
                                ? albumPhotos.map(renderPhotoCard).join("")
                                : `
                                    <div class="mobile-photos-empty">
                                        <span>♡</span>
                                        <h3>No photos found</h3>
                                        <p>Try another album or search.</p>
                                    </div>
                                `
                            }
                        </div>
                    `
            }

            <footer class="mobile-photos-footer">
                A little collection of Hisae's moments ♡
            </footer>

        </section>
    `;
}


/* =========================================
   MEMORY YEAR VIEW
========================================= */

function renderMemoryYear() {
    const yearPhotos = getMemoryPhotos(selectedMemoryYear);

    return `
        <section class="mobile-app-screen mobile-photos-screen">

            <header class="mobile-photos-subheader">
                <button data-mobile-memory-back>‹</button>

                <div>
                    <span>MEMORIES</span>
                    <h1>${selectedMemoryYear}</h1>
                </div>

                <span></span>
            </header>

            <p class="mobile-memory-description">
                Little moments from ${selectedMemoryYear}.
            </p>

            <div class="mobile-photos-grid">
                ${yearPhotos.map(renderPhotoCard).join("")}
            </div>

        </section>
    `;
}


/* =========================================
   PHOTO VIEWER
========================================= */

function renderPhotoViewer() {
    const photo = getPhotoById(selectedPhotoId);

    if (!photo) return "";

    const currentPhotos = selectedMemoryYear
        ? getMemoryPhotos(selectedMemoryYear)
        : getAlbumPhotos(currentAlbum);

    const currentIndex = currentPhotos.findIndex(
        item => item.id === selectedPhotoId
    );

    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex < currentPhotos.length - 1;

    return `
        <section class="mobile-photo-viewer">

            <header class="mobile-photo-viewer-header">
                <button data-mobile-photo-close aria-label="Close">‹</button>

                <div>
                    <strong>${escapeHTML(photo.caption)}</strong>
                    <span>${formatPhotoDate(photo.date)}</span>
                </div>

                <button
                    data-mobile-photo-favorite="${escapeHTML(photo.id)}"
                    aria-label="Toggle favorite"
                    class="${photo.favorite ? "is-favorite" : ""}"
                >
                    ${photo.favorite ? "♥" : "♡"}
                </button>
            </header>

            <div class="mobile-photo-viewer-image">
                <button
                    data-mobile-photo-previous
                    ${hasPrevious ? "" : "disabled"}
                    aria-label="Previous photo"
                >‹</button>

                <img
                    src="${escapeHTML(photo.src)}"
                    alt="${escapeHTML(photo.caption)}"
                >

                <button
                    data-mobile-photo-next
                    ${hasNext ? "" : "disabled"}
                    aria-label="Next photo"
                >›</button>
            </div>

            <div class="mobile-photo-viewer-details">
                <span class="mobile-photo-location">
                    ⌖ ${escapeHTML(photo.location || "Unknown location")}
                </span>

                <h2>${escapeHTML(photo.caption)}</h2>

                <p>${escapeHTML(photo.description || "")}</p>

                <span class="mobile-photo-filename">
                    ${escapeHTML(photo.name)}
                </span>
            </div>

            <div class="mobile-photo-viewer-counter">
                ${currentIndex + 1} / ${currentPhotos.length}
            </div>

        </section>
    `;
}


/* =========================================
   APP RENDERER
========================================= */

export function renderMobilePhotos() {
    let content = renderGallery();

    if (selectedMemoryYear !== null) {
        content = renderMemoryYear();
    }

    if (selectedPhotoId !== null) {
        content += renderPhotoViewer();
    }

    return content;
}


/* =========================================
   CLICK HANDLER
========================================= */

export function handleMobilePhotosClick(event, refresh) {
    const albumButton = event.target.closest(
        "[data-mobile-photo-album]"
    );

    if (albumButton) {
        currentAlbum = albumButton.dataset.mobilePhotoAlbum;
        selectedMemoryYear = null;
        selectedPhotoId = null;
        searchQuery = "";
        refresh();
        return true;
    }

    const yearButton = event.target.closest(
        "[data-mobile-memory-year]"
    );

    if (yearButton) {
        selectedMemoryYear = yearButton.dataset.mobileMemoryYear;
        selectedPhotoId = null;
        refresh();
        return true;
    }

    if (event.target.closest("[data-mobile-memory-back]")) {
        selectedMemoryYear = null;
        refresh();
        return true;
    }

    const photoButton = event.target.closest(
        "[data-mobile-photo-open]"
    );

    if (photoButton) {
        selectedPhotoId = photoButton.dataset.mobilePhotoOpen;
        refresh();
        return true;
    }

    if (event.target.closest("[data-mobile-photo-close]")) {
        selectedPhotoId = null;
        refresh();
        return true;
    }

    const favoriteButton = event.target.closest(
        "[data-mobile-photo-favorite]"
    );

    if (favoriteButton) {
        const photo = getPhotoById(
            favoriteButton.dataset.mobilePhotoFavorite
        );

        if (photo) {
            photo.favorite = !photo.favorite;
        }

        refresh();
        return true;
    }

    if (event.target.closest("[data-mobile-photo-previous]")) {
        navigatePhoto(-1);
        refresh();
        return true;
    }

    if (event.target.closest("[data-mobile-photo-next]")) {
        navigatePhoto(1);
        refresh();
        return true;
    }

    return false;
}


/* =========================================
   PHOTO NAVIGATION
========================================= */

function navigatePhoto(direction) {
    const currentPhotos = selectedMemoryYear
        ? getMemoryPhotos(selectedMemoryYear)
        : getAlbumPhotos(currentAlbum);

    const currentIndex = currentPhotos.findIndex(
        photo => photo.id === selectedPhotoId
    );

    const nextPhoto = currentPhotos[currentIndex + direction];

    if (nextPhoto) {
        selectedPhotoId = nextPhoto.id;
    }
}


/* =========================================
   SEARCH HANDLER
========================================= */

export function handleMobilePhotosInput(event, root) {
    if (!event.target.matches("[data-mobile-photos-search]")) {
        return;
    }

    const input = event.target;
    const cursorPosition = input.selectionStart;

    searchQuery = input.value;

    const screen = root.querySelector(".mobile-photos-screen");

    if (!screen) return;

    const newScreen = document.createElement("div");
    newScreen.innerHTML = renderGallery();

    screen.replaceWith(newScreen.firstElementChild);

    const newInput = root.querySelector(
        "[data-mobile-photos-search]"
    );

    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(cursorPosition, cursorPosition);
    }
}


/* =========================================
   RESET
========================================= */

export function resetMobilePhotos() {
    currentAlbum = "all";
    searchQuery = "";
    selectedPhotoId = null;
    selectedMemoryYear = null;
}
