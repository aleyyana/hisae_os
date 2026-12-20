import { musicLibrary, musicTracks } from "./musicData.js";
import { musicPlayer } from "./musicPlayer.js";


let currentView = "listen";
let selectedCollection = null;
let searchQuery = "";
let unsubscribePlayer = null;
let activeMusicContainer = null;

const icons = {
    listen: "♫",
    browse: "⌕",
    albums: "▣",
    artists: "♙",
    songs: "☷",
    playlists: "☰"
};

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

function getAllPlaylists() {
    return musicLibrary.playlists || [];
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

function getUniqueArtists() {
    return [...new Set(musicTracks.map(track => track.artist))];
}

function renderTrackRow(track, index, options = {}) {
    const currentTrack = musicPlayer.getCurrentTrack();
    const isCurrent = currentTrack?.id === track.id;

    return `
        <button
            class="music-track-row ${isCurrent ? "is-current" : ""}"
            data-track-id="${escapeHTML(track.id)}"
            data-track-index="${index}"
            type="button"
        >
            <span class="track-number">
                ${isCurrent ? "♫" : String(index + 1).padStart(2, "0")}
            </span>

            <img
                class="track-cover"
                src="${escapeHTML(track.cover || "")}"
                alt=""
                onerror="this.style.visibility='hidden'"
            >

            <span class="track-information">
                <span class="track-title">${escapeHTML(track.title)}</span>
                <span class="track-artist">${escapeHTML(track.artist)}</span>
            </span>

            <span class="track-album">${escapeHTML(track.album || "")}</span>
            <span class="track-duration">${escapeHTML(track.duration || "—")}</span>
        </button>
    `;
}

function renderTrackList(tracks) {
    if (!tracks.length) {
        return `<div class="music-empty">No tracks here yet ♡</div>`;
    }

    return `
        <div class="music-track-list">
            <div class="music-track-heading">
                <span>#</span>
                <span>SONG</span>
                <span>ALBUM</span>
                <span>TIME</span>
            </div>

            ${tracks.map((track, index) =>
                renderTrackRow(track, index)
            ).join("")}
        </div>
    `;
}

function renderAlbumCard(album) {
    return `
        <button class="music-card" data-open-album="${escapeHTML(album.id)}" type="button">
            <div class="music-card-artwork">
                <img src="${escapeHTML(album.cover)}" alt="${escapeHTML(album.title)}">
            </div>
            <span class="music-card-title">${escapeHTML(album.title)}</span>
            <span class="music-card-subtitle">${escapeHTML(album.artist)} · ${album.year}</span>
        </button>
    `;
}

function renderPlaylistCard(playlist) {
    return `
        <button class="music-card" data-open-playlist="${escapeHTML(playlist.id)}" type="button">
            <div class="music-card-artwork">
                <img src="${escapeHTML(playlist.cover)}" alt="${escapeHTML(playlist.title)}">
            </div>
            <span class="music-card-title">${escapeHTML(playlist.title)}</span>
            <span class="music-card-subtitle">${escapeHTML(playlist.description)}</span>
        </button>
    `;
}

function renderSection(title, content, action = "") {
    return `
        <section class="music-section">
            <div class="music-section-heading">
                <h2>${title}</h2>
                ${action}
            </div>
            ${content}
        </section>
    `;
}

function renderListenPage() {
    const recentTracks = [...musicTracks].slice(0, 4);

    return `
        <div class="music-page">
            <div class="music-greeting">
                <span class="music-eyebrow">YOUR PERSONAL SOUNDTRACK</span>
                <h1>Good afternoon, Hisae.</h1>
                <p>A little music for wherever the day takes you.</p>
            </div>

            <div class="music-hero">
                <div class="music-hero-content">
                    <span class="music-eyebrow">CURATED FOR YOU</span>
                    <h2>Velvet<br>Hours</h2>
                    <p>Your own little corner of the world.</p>
                    <button class="music-primary-button" data-play-album="album-001">
                        <span>▶</span> Play album
                    </button>
                </div>
                <img
                    src="/assets/music/albums/velvet-hours.jpg"
                    alt="Velvet Hours album artwork"
                    class="music-hero-image"
                >
            </div>

            ${renderSection(
                "Recently added",
                `<div class="music-card-grid">
                    ${musicLibrary.albums.slice(0, 4).map(renderAlbumCard).join("")}
                </div>`,
                `<button class="music-text-button" data-view="albums">See all</button>`
            )}

            ${renderSection(
                "Made for Hisae",
                `<div class="music-card-grid">
                    ${getAllPlaylists().map(renderPlaylistCard).join("")}
                </div>`
            )}

            ${renderSection(
                "Recently played",
                renderTrackList(recentTracks)
            )}
        </div>
    `;
}

function renderBrowsePage() {
    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">DISCOVER</span>
                <h1>Browse</h1>
                <p>Find something that feels like you.</p>
            </div>

            ${renderSection(
                "Albums",
                `<div class="music-card-grid">
                    ${musicLibrary.albums.map(renderAlbumCard).join("")}
                </div>`
            )}

            ${renderSection(
                "Singles",
                `<div class="music-card-grid">
                    ${(musicLibrary.singles || []).map(single => `
                        <button class="music-card" data-play-single="${escapeHTML(single.id)}" type="button">
                            <div class="music-card-artwork">
                                <img src="${escapeHTML(single.cover)}" alt="${escapeHTML(single.title)}">
                            </div>
                            <span class="music-card-title">${escapeHTML(single.title)}</span>
                            <span class="music-card-subtitle">${escapeHTML(single.artist)} · Single</span>
                        </button>
                    `).join("")}
                </div>`
            )}

            ${renderSection(
                "Playlists",
                `<div class="music-card-grid">
                    ${getAllPlaylists().map(renderPlaylistCard).join("")}
                </div>`
            )}
        </div>
    `;
}

function renderAlbumsPage() {
    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">YOUR COLLECTION</span>
                <h1>Albums</h1>
                <p>Your favourite records, all in one place.</p>
            </div>

            <div class="music-card-grid music-card-grid-large">
                ${musicLibrary.albums.map(renderAlbumCard).join("")}
            </div>
        </div>
    `;
}

function renderSongsPage() {
    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">YOUR COLLECTION</span>
                <h1>Songs</h1>
                <p>Every song in your library.</p>
            </div>

            ${renderTrackList(getAllTracks())}
        </div>
    `;
}

function renderPlaylistsPage() {
    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">YOUR COLLECTION</span>
                <h1>Playlists</h1>
                <p>Collections for every mood.</p>
            </div>

            <div class="music-card-grid music-card-grid-large">
                ${getAllPlaylists().map(renderPlaylistCard).join("")}
            </div>
        </div>
    `;
}

function renderArtistsPage() {
    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">YOUR COLLECTION</span>
                <h1>Artists</h1>
                <p>The artists in your library.</p>
            </div>

            <div class="music-artist-list">
                ${getUniqueArtists().map(artist => `
                    <div class="music-artist-row">
                        <div class="music-artist-avatar">♫</div>
                        <span>${escapeHTML(artist)}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function renderCollectionPage(type, id) {
    const collection = type === "album"
        ? getAlbum(id)
        : type === "playlist"
            ? getPlaylist(id)
            : null;

    if (!collection) return renderListenPage();

    const tracks = getCollectionTracks(type, id);

    return `
        <div class="music-page">
            <button class="music-back-button" data-view="${currentView}">
                ← Back
            </button>

            <div class="music-collection-header">
                <img src="${escapeHTML(collection.cover)}" alt="">
                <div>
                    <span class="music-eyebrow">${type === "album" ? "ALBUM" : "PLAYLIST"}</span>
                    <h1>${escapeHTML(collection.title)}</h1>
                    <p>${escapeHTML(collection.artist || collection.description || "Hisae")}</p>
                    <span class="music-collection-count">${tracks.length} songs</span>

                    <button
                        class="music-primary-button"
                        data-play-collection="${escapeHTML(id)}"
                        data-collection-type="${type}"
                    >
                        ▶ Play
                    </button>
                </div>
            </div>

            ${renderTrackList(tracks)}
        </div>
    `;
}

function renderSearchPage() {
    const query = searchQuery.toLowerCase();

    const tracks = musicTracks.filter(track =>
        `${track.title} ${track.artist} ${track.album}`
            .toLowerCase()
            .includes(query)
    );

    const albums = musicLibrary.albums.filter(album =>
        `${album.title} ${album.artist}`.toLowerCase().includes(query)
    );

    const playlists = getAllPlaylists().filter(playlist =>
        `${playlist.title} ${playlist.description}`.toLowerCase().includes(query)
    );

    return `
        <div class="music-page">
            <div class="music-page-heading">
                <span class="music-eyebrow">SEARCH YOUR LIBRARY</span>
                <h1>Results</h1>
                <p>${escapeHTML(searchQuery)}</p>
            </div>

            ${albums.length ? renderSection(
                "Albums",
                `<div class="music-card-grid">${albums.map(renderAlbumCard).join("")}</div>`
            ) : ""}

            ${playlists.length ? renderSection(
                "Playlists",
                `<div class="music-card-grid">${playlists.map(renderPlaylistCard).join("")}</div>`
            ) : ""}

            ${renderSection("Songs", renderTrackList(tracks))}
        </div>
    `;
}

function renderCurrentPage() {
    if (selectedCollection) {
        return renderCollectionPage(
            selectedCollection.type,
            selectedCollection.id
        );
    }

    if (searchQuery.trim()) return renderSearchPage();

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

function renderPlayerBar() {
    return `
        <footer class="music-player-bar">
            <div class="music-now-playing">
                <img class="player-cover" src="" alt="">
                <div class="player-track-info">
                    <span class="player-track-title">Not playing</span>
                    <span class="player-track-artist">Choose a song</span>
                </div>
            </div>

            <div class="music-player-controls">
                <div class="player-buttons">
                    <button class="player-icon-button" data-player-action="shuffle" title="Shuffle">⤨</button>
                    <button class="player-icon-button" data-player-action="previous" title="Previous">◀◀</button>
                    <button class="player-play-button" data-player-action="toggle" title="Play">▶</button>
                    <button class="player-icon-button" data-player-action="next" title="Next">▶▶</button>
                    <button class="player-icon-button" data-player-action="repeat" title="Repeat">↻</button>
                </div>

                <div class="player-progress">
                    <span class="player-current-time">0:00</span>
                    <input
                        class="player-seek"
                        type="range"
                        min="0"
                        max="100"
                        value="0"
                        step="0.1"
                        aria-label="Seek"
                    >
                    <span class="player-duration">0:00</span>
                </div>
            </div>

            <div class="music-player-volume">
                <span>♫</span>
                <input
                    class="player-volume"
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value="0.7"
                    aria-label="Volume"
                >
            </div>
        </footer>
    `;
}

function updatePlayerUI(container, state) {
    const currentTrack = state.currentTrack;

    const cover = container.querySelector(".player-cover");
    const title = container.querySelector(".player-track-title");
    const artist = container.querySelector(".player-track-artist");
    const playButton = container.querySelector(".player-play-button");
    const seek = container.querySelector(".player-seek");
    const currentTime = container.querySelector(".player-current-time");
    const duration = container.querySelector(".player-duration");
    const volume = container.querySelector(".player-volume");
    const shuffle = container.querySelector('[data-player-action="shuffle"]');
    const repeat = container.querySelector('[data-player-action="repeat"]');

    if (!cover) return;

    cover.src = currentTrack?.cover || "";
    cover.style.visibility = currentTrack?.cover ? "visible" : "hidden";

    title.textContent = currentTrack?.title || "Not playing";
    artist.textContent = currentTrack?.artist || "Choose a song";

    playButton.textContent = state.isPlaying ? "Ⅱ" : "▶";

    seek.max = state.duration || 100;
    seek.value = state.currentTime || 0;

    currentTime.textContent = formatTime(state.currentTime);
    duration.textContent = formatTime(state.duration);

    volume.value = state.volume;

    shuffle.classList.toggle("is-active", state.isShuffle);
    repeat.classList.toggle("is-active", state.repeatMode !== "off");
    repeat.title = `Repeat: ${state.repeatMode}`;

    const errorMessage = container.querySelector(".music-player-error");

    if (errorMessage) {
    errorMessage.textContent = state.error || "";
}
}

function playCollection(type, id, trackId = null) {
    const tracks = getCollectionTracks(type, id);

    if (!tracks.length) return;

    musicPlayer.setQueue(tracks, trackId);
}

function playTrackFromList(trackId) {
    const track = getTrack(trackId);
    if (!track) return;

    const tracks = getAllTracks();
    musicPlayer.setQueue(tracks, trackId);
}

function handleClick(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.view) {
        currentView = button.dataset.view;
        selectedCollection = null;
        searchQuery = "";
        renderPage();
        return;
    }

    if (button.dataset.openAlbum) {
        selectedCollection = {
            type: "album",
            id: button.dataset.openAlbum
        };
        renderPage();
        return;
    }

    if (button.dataset.openPlaylist) {
        selectedCollection = {
            type: "playlist",
            id: button.dataset.openPlaylist
        };
        renderPage();
        return;
    }

    if (button.dataset.playAlbum) {
        playCollection("album", button.dataset.playAlbum);
        return;
    }

    if (button.dataset.playCollection) {
        playCollection(
            button.dataset.collectionType,
            button.dataset.playCollection
        );
        return;
    }

    if (button.dataset.playSingle) {
        playCollection("single", button.dataset.playSingle);
        return;
    }

    if (button.dataset.trackId) {
        const trackId = button.dataset.trackId;

        if (selectedCollection) {
            playCollection(
                selectedCollection.type,
                selectedCollection.id,
                trackId
            );
        } else {
            playTrackFromList(trackId);
        }

        return;
    }

    if (button.dataset.playerAction) {
        switch (button.dataset.playerAction) {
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
    }
}

function handleInput(event) {
    if (event.target.matches(".player-seek")) {
        musicPlayer.seek(Number(event.target.value));
    }

    if (event.target.matches(".player-volume")) {
        musicPlayer.setVolume(Number(event.target.value));
    }

    if (event.target.matches(".music-search-input")) {
        searchQuery = event.target.value;
        selectedCollection = null;
        renderPage();
    }
}

function renderPage() {
    const page = activeMusicContainer?.querySelector(".music-main-content");

    if (!page) return;

    page.innerHTML = renderCurrentPage();

    activeMusicContainer.querySelectorAll(".music-nav-item").forEach(item => {
        item.classList.toggle(
            "is-active",
            item.dataset.view === currentView
        );
    });
}

export function renderMusic(container) {
    // IMPORTANT : définir le conteneur AVANT renderPage()
    activeMusicContainer = container;

    if (unsubscribePlayer) {
        unsubscribePlayer();
        unsubscribePlayer = null;
    }

    currentView = "listen";
    selectedCollection = null;
    searchQuery = "";

    container.innerHTML = `
        <div class="music-app">
            <aside class="music-sidebar">
                <div class="music-brand">
                    <span class="music-brand-symbol">♫</span>
                    <div>
                        <strong>Music</strong>
                        <small>VELVET ARCHIVE</small>
                    </div>
                </div>

                <label class="music-search">
                    <span>⌕</span>
                    <input
                        class="music-search-input"
                        type="search"
                        placeholder="Search your library"
                    >
                </label>

                <div class="music-nav-group">
                    <span class="music-nav-label">LISTEN</span>
                    <button class="music-nav-item is-active" data-view="listen">
                        <span>♫</span> Listen Now
                    </button>
                    <button class="music-nav-item" data-view="browse">
                        <span>⌕</span> Browse
                    </button>
                </div>

                <div class="music-nav-group">
                    <span class="music-nav-label">LIBRARY</span>
                    <button class="music-nav-item" data-view="albums">
                        <span>▣</span> Albums
                    </button>
                    <button class="music-nav-item" data-view="artists">
                        <span>♙</span> Artists
                    </button>
                    <button class="music-nav-item" data-view="songs">
                        <span>☷</span> Songs
                    </button>
                    <button class="music-nav-item" data-view="playlists">
                        <span>☰</span> Playlists
                    </button>
                </div>

                <div class="music-sidebar-footer">
                    <span>♡</span>
                    <span>Hisae's collection</span>
                </div>
            </aside>

            <main class="music-main">
                <div class="music-main-content"></div>
                ${renderPlayerBar()}
            </main>
        </div>
    `;

    container.addEventListener("click", handleClick);
    container.addEventListener("input", handleInput);

    // La page peut maintenant trouver son conteneur
    renderPage();

    unsubscribePlayer = musicPlayer.subscribe(state => {
        updatePlayerUI(container, state);
    });

    updatePlayerUI(container, musicPlayer.getState());

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("input", handleInput);

        if (unsubscribePlayer) {
            unsubscribePlayer();
            unsubscribePlayer = null;
        }

        if (activeMusicContainer === container) {
            activeMusicContainer = null;
        }
    };
}


