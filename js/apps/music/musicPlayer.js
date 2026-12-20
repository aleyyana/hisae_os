import { musicTracks } from "./musicData.js";

class MusicPlayer {
    constructor() {
        this.audio = new Audio();
        this.audio.preload = "metadata";

        this.queue = [];
        this.currentIndex = -1;
        this.isShuffle = false;
        this.repeatMode = "off";

        this.listeners = new Set();

        this.audio.addEventListener("timeupdate", () => this.emit());
        this.audio.addEventListener("loadedmetadata", () => this.emit());
        this.audio.addEventListener("play", () => this.emit());
        this.audio.addEventListener("pause", () => this.emit());

        this.audio.addEventListener("ended", () => {
            this.handleEnded();
        });

        this.audio.addEventListener("error", () => {
            console.error("Impossible de lire ce fichier audio :", this.audio.src);
            this.emit();
        });
    }

    subscribe(callback) {
        this.listeners.add(callback);

        return () => {
            this.listeners.delete(callback);
        };
    }

    emit() {
        const state = this.getState();

        this.listeners.forEach(callback => callback(state));
    }

    getState() {
        return {
            currentTrack: this.getCurrentTrack(),
            isPlaying: !this.audio.paused,
            currentTime: this.audio.currentTime || 0,
            duration: Number.isFinite(this.audio.duration)
                ? this.audio.duration
                : 0,
            volume: this.audio.volume,
            isShuffle: this.isShuffle,
            repeatMode: this.repeatMode,
            queue: [...this.queue],
            currentIndex: this.currentIndex
        };
    }

    getCurrentTrack() {
        if (this.currentIndex < 0) return null;
        return this.queue[this.currentIndex] || null;
    }

    setQueue(tracks, startTrackId = null) {
        this.queue = [...tracks];

        const index = startTrackId
            ? this.queue.findIndex(track => track.id === startTrackId)
            : 0;

        this.currentIndex = index >= 0 ? index : 0;

        if (this.queue.length) {
            this.loadCurrentTrack(true);
        } else {
            this.stop();
        }

        this.emit();
    }

    playTrack(trackId) {
        const index = this.queue.findIndex(track => track.id === trackId);

        if (index === -1) {
            const track = musicTracks.find(item => item.id === trackId);

            if (!track) return;

            this.queue = [track];
            this.currentIndex = 0;
        } else {
            this.currentIndex = index;
        }

        this.loadCurrentTrack();
    }

    loadCurrentTrack(autoplay = true) {
        const track = this.getCurrentTrack();

        if (!track) return;

        this.audio.src = track.src;
        this.audio.load();

        if (autoplay) {
            this.audio.play().catch(error => {
                console.warn("La lecture n'a pas pu démarrer :", error);
                this.emit();
            });
        }

        this.emit();
    }

    togglePlay() {
        if (!this.getCurrentTrack()) {
            if (musicTracks.length) {
                this.setQueue(musicTracks);
            }
            return;
        }

        if (this.audio.paused) {
            this.audio.play().catch(error => console.warn(error));
        } else {
            this.audio.pause();
        }

        this.emit();
    }

    play() {
        if (this.getCurrentTrack()) {
            this.audio.play().catch(error => console.warn(error));
        }
    }

    pause() {
        this.audio.pause();
    }

    stop() {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.removeAttribute("src");
        this.audio.load();
        this.currentIndex = -1;
        this.emit();
    }

    next() {
        if (!this.queue.length) return;

        if (this.isShuffle && this.queue.length > 1) {
            let nextIndex;

            do {
                nextIndex = Math.floor(Math.random() * this.queue.length);
            } while (nextIndex === this.currentIndex);

            this.currentIndex = nextIndex;
        } else {
            this.currentIndex = (this.currentIndex + 1) % this.queue.length;
        }

        this.loadCurrentTrack();
    }

    previous() {
        if (!this.queue.length) return;

        if (this.audio.currentTime > 3) {
            this.audio.currentTime = 0;
            this.emit();
            return;
        }

        this.currentIndex =
            (this.currentIndex - 1 + this.queue.length) % this.queue.length;

        this.loadCurrentTrack();
    }

    seek(time) {
        if (!Number.isFinite(this.audio.duration)) return;

        this.audio.currentTime = Math.max(
            0,
            Math.min(time, this.audio.duration)
        );

        this.emit();
    }

    setVolume(value) {
        this.audio.volume = Math.max(0, Math.min(1, value));
        this.emit();
    }

    toggleShuffle() {
        this.isShuffle = !this.isShuffle;
        this.emit();
    }

    cycleRepeat() {
        const modes = ["off", "all", "one"];
        const index = modes.indexOf(this.repeatMode);

        this.repeatMode = modes[(index + 1) % modes.length];
        this.emit();
    }

    handleEnded() {
        if (this.repeatMode === "one") {
            this.audio.currentTime = 0;
            this.audio.play().catch(error => console.warn(error));
            return;
        }

        if (this.currentIndex < this.queue.length - 1 || this.repeatMode === "all") {
            this.next();
            return;
        }

        this.emit();
    }
}

export const musicPlayer = new MusicPlayer();