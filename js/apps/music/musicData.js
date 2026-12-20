export const musicLibrary = {
    albums: [
        {
            id: "album-001",
            title: "WILDCHILD",
            artist: "Alex Warre",
            year: 2026,
            cover: "/assets/music/albums/wildchild.jpg",
            tracks: ["track-001", "track-002", "track-003"]
        },
        {
            id: "album-002",
            title: "After the Rain",
            artist: "Hisae",
            year: 2025,
            cover: "/assets/music/albums/after-the-rain.jpg",
            tracks: ["track-004", "track-005"]
        }
    ],

    singles: [
        {
            id: "single-001",
            title: "Despacito",
            artist: "Hisae",
            year: 2026,
            cover: "/assets/music/singles/despacito.jpg",
            track: "track-006"
        }
    ],

    playlists: [
        {
            id: "playlist-001",
            title: "late night thoughts",
            description: "For the quiet hours.",
            cover: "/assets/music/playlists/late-night.jpg",
            tracks: ["track-001", "track-004", "track-006"]
        },
        {
            id: "playlist-002",
            title: "soft mornings",
            description: "Slow mornings and warm coffee.",
            cover: "/assets/music/playlists/soft-mornings.jpg",
            tracks: ["track-002", "track-005"]
        }
    ]
};

export const musicTracks = [
    {
        id: "track-001",
        title: "Cry Wolf",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "2:41",
        src: "/assets/music/albums/cry-wolf.mp3",
        cover: "/assets/music/albums/WILDCHILD.jpg"
    },
    {
        id: "track-002",
        title: "Slow Motion",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "0:00",
        src: "/assets/music/albums/slow-motion.mp3",
        cover: "/assets/music/albums/velvet-hours.jpg"
    },
    {
        id: "track-003",
        title: "Room 204",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "0:00",
        src: "/assets/music/albums/room-204.mp3",
        cover: "/assets/music/albums/velvet-hours.jpg"
    },
    {
        id: "track-004",
        title: "After the Rain",
        artist: "Hisae",
        album: "After the Rain",
        duration: "0:00",
        src: "/assets/music/albums/after-the-rain.mp3",
        cover: "/assets/music/albums/after-the-rain.jpg"
    },
    {
        id: "track-005",
        title: "Almost Home",
        artist: "Hisae",
        album: "After the Rain",
        duration: "0:00",
        src: "/assets/music/albums/almost-home.mp3",
        cover: "/assets/music/albums/after-the-rain.jpg"
    },
    {
        id: "track-006",
        title: "Despacito",
        artist: "Sunghoon",
        album: "Single",
        duration: "1:48",
        src: "/assets/music/singles/despacito.mp3",
        cover: "/assets/music/singles/despacito.jpg"
    }
];