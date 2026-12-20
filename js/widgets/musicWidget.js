
import { musicPlayer } from "../apps/music/musicPlayer.js";

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function createMusicWidget() {
    return `
        <div class="music-widget">

            <div class="music-artwork">
                <img
                    class="music-widget-cover"
                    src=""
                    alt="Album cover"
                />
                <span class="music-widget-placeholder">♡</span>
            </div>

            <div class="music-information">

                <span class="widget-eyebrow">
                    HISAE'S PLAYLIST
                </span>

                <div class="music-title">Nothing playing</div>

                <div class="music-artist">
                    Select a song from your library
                </div>

                <div class="music-widget-timeline">
                    <input
                        class="music-progress"
                        type="range"
                        min="0"
                        max="100"
                        value="0"
                        step="0.1"
                        aria-label="Music progress"
                    />

                    <div class="music-widget-times">
                        <span class="music-current-time">0:00</span>
                        <span class="music-duration">0:00</span>
                    </div>
                </div>

                <div class="music-footer">

                    <button
                        class="music-widget-library"
                        type="button"
                    >
                        Music Library
                    </button>

                    <div class="music-widget-controls">

                        <button
                            class="music-widget-previous"
                            type="button"
                            aria-label="Previous track"
                        >|◀</button>

                        <button
                            class="music-widget-play"
                            type="button"
                            aria-label="Play"
                        >▶</button>

                        <button
                            class="music-widget-next"
                            type="button"
                            aria-label="Next track"
                        >▶|</button>

                    </div>

                </div>

            </div>

        </div>
    `;
}

export function initMusicWidget(container) {
    if (!container) return;

    const widget = container.querySelector(".music-widget");

    if (!widget) return;

    const cover = widget.querySelector(".music-widget-cover");
    const placeholder = widget.querySelector(".music-widget-placeholder");
    const title = widget.querySelector(".music-title");
    const artist = widget.querySelector(".music-artist");
    const progress = widget.querySelector(".music-progress");
    const currentTime = widget.querySelector(".music-current-time");
    const duration = widget.querySelector(".music-duration");
    const playButton = widget.querySelector(".music-widget-play");

    function updateWidget(state) {
        const track = state.currentTrack;

        if (track) {
            title.textContent = track.title;
            artist.textContent = track.artist;

            if (track.cover) {
                cover.src = track.cover;
                cover.style.display = "block";
                placeholder.style.display = "none";
            } else {
                cover.style.display = "none";
                placeholder.style.display = "block";
            }
        } else {
            title.textContent = "Nothing playing";
            artist.textContent = "Select a song from your library";
            cover.style.display = "none";
            placeholder.style.display = "block";
        }

        const trackDuration = state.duration || 0;
        const time = state.currentTime || 0;

        progress.max = trackDuration || 100;
        progress.value = Math.min(time, trackDuration || 100);

        currentTime.textContent = formatTime(time);
        duration.textContent = formatTime(trackDuration);

        playButton.textContent = state.isPlaying ? "Ⅱ" : "▶";
        playButton.setAttribute(
            "aria-label",
            state.isPlaying ? "Pause" : "Play"
        );
    }

    // Synchronisation avec le lecteur principal
    updateWidget(musicPlayer.getState());

    const unsubscribe = musicPlayer.subscribe(updateWidget);

    // Commandes du widget
    playButton.addEventListener("click", () => {
        musicPlayer.togglePlay();
    });

    widget.querySelector(".music-widget-previous")
        .addEventListener("click", () => {
            musicPlayer.previous();
        });

    widget.querySelector(".music-widget-next")
        .addEventListener("click", () => {
            musicPlayer.next();
        });

    progress.addEventListener("input", () => {
        musicPlayer.seek(Number(progress.value));
    });

    widget.querySelector(".music-widget-library")
        .addEventListener("click", () => {
            document.dispatchEvent(
                new CustomEvent("hisae:open-app", {
                    detail: { appId: "music" }
                })
            );
        });

    // Nettoyage si le widget est retiré du DOM
    return () => {
        unsubscribe();
    };
}
