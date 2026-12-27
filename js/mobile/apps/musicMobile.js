
/* =========================================
   HISAE OS — MOBILE MUSIC
   Velvet Archive
========================================= */

import { musicLibrary, musicTracks } from "../../apps/music/musicData.js";
import { musicPlayer } from "../../apps/music/musicPlayer.js";


/* =========================================
   STATE
========================================= */

let currentView = "listen";
let selectedCollection = null;
let searchQuery = "";
let unsubscribePlayer = null;
let activeRoot = null;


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

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function getTrack(id) {
    return musicTracks.find(track => track.id === id);
}

function getAlbum(id) {
    return musicLibrary.albums.find(album => album.id === id);
}

function getPlaylist(id) {
    return musicLibrary.playlists.find(playlist => playlist.id === id);
}

function getCollectionTracks(type, id) {
    if (type === "album") {
        const album = getAlbum(id);
        return album ? album.tracks.map(getTrack).filter(Boolean) : [];
    }

    if (type === "playlist") {
        const playlist = getPlaylist(id);
        return playlist ? playlist.tracks.map(getTrack).filter(Boolean) : [];
    }

    if (type === "single") {
        const single = musicLibrary.singles.find(item => item.id === id);
        const track = single ? getTrack(single.track) : null;
        return track ? [track] : [];
    }

    return [];
}

function getAllTracks() {
    return [...musicTracks];
}

function getArtists() {
    return [...new Set(musicTracks.map(track => track.artist))];
}


/* =========================================
   TRACK ROW
========================================= */

function renderTrack(track, index) {
    const currentTrack = musicPlayer.getCurrentTrack();
    const isCurrent = currentTrack?.id === track.id;

    return `
        <button
            class="mobile-music-track ${isCurrent ? "is-current" : ""}"
            data-mobile-music-track="${escapeHTML(track.id)}"
        >
            <img
                src="${escapeHTML(track.cover || "")}"
                alt=""
                loading="lazy"
            >

            <span class="mobile-music-track-info">
                <strong>${escapeHTML(track.title)}</strong>
                <small>${escapeHTML(track.artist)}</small>
            </span>

            <span class="mobile-music-track-number">
                ${isCurrent ? "♫" : String(index + 1).padStart(2, "0")}
            </span>
        </button>
    `;
}


/* =========================================
   COLLECTION CARDS
========================================= */

function renderAlbumCard(album) {
    return `
        <button
            class="mobile-music-card"
            data-mobile-music-open-album="${escapeHTML(album.id)}"
        >
            <img src="${escapeHTML(album.cover)}" alt="">
            <strong>${escapeHTML(album.title)}</strong>
            <small>${escapeHTML(album.artist)} · ${album.year}</small>
        </button>
    `;
}

function renderPlaylistCard(playlist) {
    return `
        <button
            class="mobile-music-card"
            data-mobile-music-open-playlist="${escapeHTML(playlist.id)}"
        >
            <img src="${escapeHTML(playlist.cover)}" alt="">
            <strong>${escapeHTML(playlist.title)}</strong>
            <small>${escapeHTML(playlist.description)}</small>
        </button>
    `;
}

function renderSection(title, content) {
    return `
        <section class="mobile-music-section">
            <h2>${title}</h2>
            ${content}
        </section>
    `;
}


/* =========================================
   LISTEN NOW
========================================= */

function renderListenPage() {
    const currentTrack = musicPlayer.getCurrentTrack();

    return `
        <div class="mobile-music-page">

            <header class="mobile-music-heading">
                <span>YOUR PERSONAL SOUNDTRACK</span>
                <h1>Good evening,<br>Hisae ♡</h1>
                <p>A little music for wherever the day takes you.</p>
            </header>

            <section class="mobile-music-hero">
                <div class="mobile-music-hero-art">
                    <img
                        src="/assets/music/albums/velvet-hours.jpg"
                        alt="Velvet Hours"
                    >
                </div>

                <div class="mobile-music-hero-content">
                    <span>CURATED FOR YOU</span>
                    <h2>Velvet Hours</h2>
                    <p>Your own little corner of the world.</p>

                    <button data-mobile-music-play-album="album-001">
                        ▶ Play album
                    </button>
                </div>
            </section>

            ${renderSection(
                "Recently added",
                `<div class="mobile-music-horizontal">
                    ${musicLibrary.albums.map(renderAlbumCard).join("")}
                </div>`
            )}

            ${renderSection(
                "Made for Hisae",
                `<div class="mobile-music-horizontal">
                    ${musicLibrary.playlists.map(renderPlaylistCard).join("")}
                </div>`
            )}

            ${renderSection(
                "Your collection",
                `<div class="mobile-music-quick-links">
                    <button data-mobile-music-view="songs">♫ All songs</button>
                    <button data-mobile-music-view="albums">▣ Albums</button>
                    <button data-mobile-music-view="playlists">☰ Playlists</button>
                    <button data-mobile-music-view="artists">♙ Artists</button>
                </div>`
            )}

            ${currentTrack ? `
                <p class="mobile-music-current-hint">
                    Currently playing: ${escapeHTML(currentTrack.title)}
                </p>
            ` : ""}

        </div>
    `;
}


/* =========================================
   BROWSE
========================================= */

function renderBrowsePage() {
    return `
        <div class="mobile-music-page">
            <header class="mobile-music-heading">
                <span>DISCOVER</span>
                <h1>Browse</h1>
                <p>Find something that feels like you.</p>
            </header>

            ${renderSection(
                "Albums",
                `<div class="mobile-music-horizontal">
                    ${musicLibrary.albums.map(renderAlbumCard).join("")}
                </div>`
            )}

            ${renderSection(
                "Singles",
                `<div class="mobile-music-horizontal">
                    ${musicLibrary.singles.map(single => `
                        <button
                            class="mobile-music-card"
                            data-mobile-music-play-single="${escapeHTML(single.id)}"
                        >
                            <img src="${escapeHTML(single.cover)}" alt="">
                            <strong>${escapeHTML(single.title)}</strong>
                            <small>${escapeHTML(single.artist)} · Single</small>
                        </button>
                    `).join("")}
                </div>`
            )}

            ${renderSection(
                "Playlists",
                `<div class="mobile-music-horizontal">
                    ${musicLibrary.playlists.map(renderPlaylistCard).join("")}
                </div>`
            )}
        </div>
    `;
}


/* =========================================
   LIBRARY PAGES
========================================= */

function renderAlbumsPage() {
    return `
        <div class="mobile-music-page">
            <header class="mobile-music-heading">
                <span>YOUR COLLECTION</span>
                <h1>Albums</h1>
                <p>Your favourite records, all in one place.</p>
            </header>

            <div class="mobile-music-grid">
                ${musicLibrary.albums.map(renderAlbumCard).join("")}
            </div>
        </div>
    `;
}

function renderPlaylistsPage() {
    return `
        <div class="mobile-music-page">
            <header class="mobile-music-heading">
                <span>YOUR COLLECTION</span>
                <h1>Playlists</h1>
                <p>Collections for every mood.</p>
            </header>

            <div class="mobile-music-grid">
                ${musicLibrary.playlists.map(renderPlaylistCard).join("")}
            </div>
        </div>
    `;
}

function renderSongsPage() {
    return `
        <div class="mobile-music-page">
            <header class="mobile-music-heading">
                <span>YOUR COLLECTION</span>
                <h1>Songs</h1>
                <p>Every song in your library.</p>
            </header>

            <div class="mobile-music-track-list">
                ${musicTracks.map(renderTrack).join("")}
            </div>
        </div>
    `;
}

function renderArtistsPage() {
    return `
        <div class="mobile-music-page">
            <header class="mobile-music-heading">
                <span>YOUR COLLECTION</span>
                <h1>Artists</h1>
                <p>The artists in your library.</p>
            </header>

            <div class="mobile-music-artists">
                ${getArtists().map(artist => `
                    <div class="mobile-music-artist">
                        <span>♫</span>
                        <strong>${escapeHTML(artist)}</strong>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}


/* =========================================
   COLLECTION PAGE
========================================= */

function renderCollectionPage() {
    const { type, id } = selectedCollection;

    const collection = type === "album"
        ? getAlbum(id)
        : type === "playlist"
            ? getPlaylist(id)
            : null;

    if (!collection) return renderListenPage();

    const tracks = getCollectionTracks(type, id);

    return `
        <div class="mobile-music-page">

            <button
                class="mobile-music-back"
                data-mobile-music-back
            >
                ‹ Back
            </button>

            <div class="mobile-music-collection">

                <img
                    src="${escapeHTML(collection.cover)}"
                    alt=""
                >

                <span>${type === "album" ? "ALBUM" : "PLAYLIST"}</span>

                <h1>${escapeHTML(collection.title)}</h1>

                <p>${escapeHTML(
                    collection.artist ||
                    collection.description ||
                    "Hisae"
                )}</p>

                <small>${tracks.length} songs</small>

                <button
                    class="mobile-music-play-collection"
                    data-mobile-music-play-collection="${escapeHTML(id)}"
                    data-mobile-music-collection-type="${type}"
                >
                    ▶ Play
                </button>
            </div>

            <div class="mobile-music-track-list">
                ${tracks.map(renderTrack).join("")}
            </div>

        </div>
    `;
}


/* =========================================
   SEARCH
========================================= */

function renderSearchPage() {
    const query = searchQuery.toLowerCase();

    const tracks = musicTracks.filter(track =>
        `${track.title} ${track.artist} ${track.album}`
            .toLowerCase().includes(query)
    );

    const albums = musicLibrary.albums.filter(album =>
        `${album.title} ${album.artist}`
            .toLowerCase().includes(query)
    );

    const playlists = musicLibrary.playlists.filter(playlist =>
        `${playlist.title} ${playlist.description}`
            .toLowerCase().includes(query)
    );

    return `
        <div class="mobile-music-page">

            <header class="mobile-music-heading">
                <span>SEARCH YOUR LIBRARY</span>
                <h1>Results</h1>
                <p>${escapeHTML(searchQuery)}</p>
            </header>

            ${albums.length ? renderSection(
                "Albums",
                `<div class="mobile-music-grid">
                    ${albums.map(renderAlbumCard).join("")}
                </div>`
            ) : ""}

            ${playlists.length ? renderSection(
                "Playlists",
                `<div class="mobile-music-grid">
                    ${playlists.map(renderPlaylistCard).join("")}
                </div>`
            ) : ""}

            ${renderSection(
                "Songs",
                `<div class="mobile-music-track-list">
                    ${tracks.map(renderTrack).join("")}
                </div>`
            )}

            ${!albums.length && !playlists.length && !tracks.length
                ? `<p class="mobile-music-empty">No results found ♡</p>`
                : ""
            }

        </div>
    `;
}


/* =========================================
   PAGE ROUTER
========================================= */

function renderCurrentPage() {
    if (selectedCollection) {
        return renderCollectionPage();
    }

    if (searchQuery.trim()) {
        return renderSearchPage();
    }

    switch (currentView) {
        case "listen": return renderListenPage();
        case "browse": return renderBrowsePage();
        case "albums": return renderAlbumsPage();
        case "artists": return renderArtistsPage();
        case "songs": return renderSongsPage();
        case "playlists": return renderPlaylistsPage();
        default: return renderListenPage();
    }
}


/* =========================================
   PLAYER BAR
========================================= */

function renderPlayerBar() {
    return `
        <footer class="mobile-music-player">

            <div class="mobile-music-player-main">
                <img class="mobile-music-player-cover" src="" alt="">

                <div class="mobile-music-player-info">
                    <strong class="mobile-music-player-title">Not playing</strong>
                    <span class="mobile-music-player-artist">Choose a song</span>
                </div>

                <button
                    data-mobile-music-action="toggle"
                    class="mobile-music-player-toggle"
                    aria-label="Play or pause"
                >▶</button>
            </div>

            <div class="mobile-music-progress">
                <span class="mobile-music-current-time">0:00</span>

                <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.1"
                    value="0"
                    class="mobile-music-seek"
                    aria-label="Seek"
                >

                <span class="mobile-music-duration">0:00</span>
            </div>

            <div class="mobile-music-player-extra">
                <button data-mobile-music-action="shuffle">⤨ Shuffle</button>
                <button data-mobile-music-action="previous">◀◀</button>
                <button data-mobile-music-action="next">▶▶</button>
                <button data-mobile-music-action="repeat">↻ Repeat</button>
            </div>

        </footer>
    `;
}


/* =========================================
   PLAYER UI UPDATE
========================================= */

function updatePlayerUI(state) {
    if (!activeRoot) return;

    const cover = activeRoot.querySelector(".mobile-music-player-cover");
    const title = activeRoot.querySelector(".mobile-music-player-title");
    const artist = activeRoot.querySelector(".mobile-music-player-artist");
    const toggle = activeRoot.querySelector(".mobile-music-player-toggle");
    const seek = activeRoot.querySelector(".mobile-music-seek");
    const currentTime = activeRoot.querySelector(".mobile-music-current-time");
    const duration = activeRoot.querySelector(".mobile-music-duration");

    if (!cover || !title || !artist || !toggle || !seek) return;

    const track = state.currentTrack;

    cover.src = track?.cover || "";
    cover.style.visibility = track?.cover ? "visible" : "hidden";

    title.textContent = track?.title || "Not playing";
    artist.textContent = track?.artist || "Choose a song";

    toggle.textContent = state.isPlaying ? "Ⅱ" : "▶";

    seek.max = state.duration || 100;
    seek.value = state.currentTime || 0;

    currentTime.textContent = formatTime(state.currentTime);
    duration.textContent = formatTime(state.duration);

    const shuffle = activeRoot.querySelector(
        '[data-mobile-music-action="shuffle"]'
    );

    const repeat = activeRoot.querySelector(
        '[data-mobile-music-action="repeat"]'
    );

    shuffle?.classList.toggle("is-active", state.isShuffle);
    repeat?.classList.toggle("is-active", state.repeatMode !== "off");
}


/* =========================================
   RENDER
========================================= */

function renderMusicContent() {
    if (!activeRoot) return;

    const page = activeRoot.querySelector(".mobile-music-content");

    if (!page) return;

    page.innerHTML = renderCurrentPage();

    activeRoot.querySelectorAll("[data-mobile-music-view]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.mobileMusicView === currentView
        );
    });

    updatePlayerUI(musicPlayer.getState());
}


/* =========================================
   PLAYBACK
========================================= */

function playCollection(type, id, trackId = null) {
    const tracks = getCollectionTracks(type, id);

    if (tracks.length) {
        musicPlayer.setQueue(tracks, trackId);
    }
}

function playTrack(trackId) {
    const track = getTrack(trackId);

    if (!track) return;

    musicPlayer.setQueue(getAllTracks(), trackId);
}


/* =========================================
   CLICK HANDLER
========================================= */

export function handleMobileMusicClick(event, refresh) {
    const viewButton = event.target.closest("[data-mobile-music-view]");

    if (viewButton) {
        currentView = viewButton.dataset.mobileMusicView;
        selectedCollection = null;
        searchQuery = "";
        renderMusicContent();
        return true;
    }

    if (event.target.closest("[data-mobile-music-back]")) {
        selectedCollection = null;
        renderMusicContent();
        return true;
    }

    const albumButton = event.target.closest(
        "[data-mobile-music-open-album]"
    );

    if (albumButton) {
        selectedCollection = {
            type: "album",
            id: albumButton.dataset.mobileMusicOpenAlbum
        };

        renderMusicContent();
        return true;
    }

    const playlistButton = event.target.closest(
        "[data-mobile-music-open-playlist]"
    );

    if (playlistButton) {
        selectedCollection = {
            type: "playlist",
            id: playlistButton.dataset.mobileMusicOpenPlaylist
        };

        renderMusicContent();
        return true;
    }

    const playAlbumButton = event.target.closest(
        "[data-mobile-music-play-album]"
    );

    if (playAlbumButton) {
        playCollection("album", playAlbumButton.dataset.mobileMusicPlayAlbum);
        return true;
    }

    const playSingleButton = event.target.closest(
        "[data-mobile-music-play-single]"
    );

    if (playSingleButton) {
        playCollection("single", playSingleButton.dataset.mobileMusicPlaySingle);
        return true;
    }

    const playCollectionButton = event.target.closest(
        "[data-mobile-music-play-collection]"
    );

    if (playCollectionButton) {
        playCollection(
            playCollectionButton.dataset.mobileMusicCollectionType,
            playCollectionButton.dataset.mobileMusicPlayCollection
        );
        return true;
    }

    const trackButton = event.target.closest("[data-mobile-music-track]");

    if (trackButton) {
        const trackId = trackButton.dataset.mobileMusicTrack;

        if (selectedCollection) {
            playCollection(
                selectedCollection.type,
                selectedCollection.id,
                trackId
            );
        } else {
            playTrack(trackId);
        }

        return true;
    }

    const playerAction = event.target.closest(
        "[data-mobile-music-action]"
    );

    if (playerAction) {
        switch (playerAction.dataset.mobileMusicAction) {
            case "toggle":
                musicPlayer.togglePlay();
                break;

            case "previous":
                musicPlayer.previous();
                break;

            case "next":
                musicPlayer.next();
                break;

            case "shuffle":
                musicPlayer.toggleShuffle();
                break;

            case "repeat":
                musicPlayer.cycleRepeat();
                break;
        }

        return true;
    }

    return false;
}


/* =========================================
   INPUT HANDLER
========================================= */

export function handleMobileMusicInput(event) {
    if (event.target.matches(".mobile-music-seek")) {
        musicPlayer.seek(Number(event.target.value));
        return;
    }

    if (event.target.matches(".mobile-music-search-input")) {
        searchQuery = event.target.value;
        selectedCollection = null;
        renderMusicContent();
    }
}


/* =========================================
   APP RENDERER
========================================= */

export function renderMobileMusic() {
    if (unsubscribePlayer) {
        unsubscribePlayer();
        unsubscribePlayer = null;
    }

    currentView = "listen";
    selectedCollection = null;
    searchQuery = "";

    return `
        <section class="mobile-app-screen mobile-music-screen">

            <header class="mobile-music-topbar">
                <div>
                    <span class="mobile-music-brand-icon">♫</span>
                    <div>
                        <strong>Music</strong>
                        <small>VELVET ARCHIVE</small>
                    </div>
                </div>
            </header>

            <label class="mobile-music-search">
                <span>⌕</span>
                <input
                    type="search"
                    class="mobile-music-search-input"
                    placeholder="Search your library..."
                >
            </label>

            <main class="mobile-music-content">
                ${renderCurrentPage()}
            </main>

            ${renderPlayerBar()}

            <nav class="mobile-music-navigation">
                <button class="active" data-mobile-music-view="listen">
                    <span>♫</span>
                    Listen
                </button>

                <button data-mobile-music-view="browse">
                    <span>⌕</span>
                    Browse
                </button>

                <button data-mobile-music-view="albums">
                    <span>▣</span>
                    Albums
                </button>

                <button data-mobile-music-view="playlists">
                    <span>☰</span>
                    Playlists
                </button>
            </nav>

        </section>
    `;
}


/* =========================================
   INITIALIZE / CLEANUP
========================================= */

export function initMobileMusic(root) {
    activeRoot = root;

    if (unsubscribePlayer) {
        unsubscribePlayer();
        unsubscribePlayer = null;
    }

    unsubscribePlayer = musicPlayer.subscribe(state => {
        updatePlayerUI(state);
    });

    updatePlayerUI(musicPlayer.getState());
}

export function resetMobileMusic() {
    if (unsubscribePlayer) {
        unsubscribePlayer();
        unsubscribePlayer = null;
    }

    activeRoot = null;
    currentView = "listen";
    selectedCollection = null;
    searchQuery = "";
}
