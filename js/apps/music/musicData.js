export const musicLibrary = {
    albums: [
        {
            id: "album-001",
            title: "WILDCHILD",
            artist: "Alex Warren",
            year: 2026,
            cover: "/assets/music/albums/wildchild.jpg",
            tracks: ["track-001", "track-002", "track-003"]
        },
        {
            id: "album-002",
            title: "spilling my guts",
            artist: "Alyssa Grace",
            year: 2025,
            cover: "/assets/music/albums/spilling-my-guts.jpg",
            tracks: ["track-004", "track-005"]
        }
    ],

    singles: [
        {
            id: "single-001",
            title: "Spark",
            artist: "Hisae",
            year: 2026,
            cover: "/assets/music/singles/spark.png",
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
        title: "SAME STARS",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "3:19",
        src: "/assets/music/albums/same-stars.mp3",
        cover: "/assets/music/albums/WILDCHILD.jpg"
    },
    {
        id: "track-003",
        title: "Fine Place to Die",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "3:07",
        src: "/assets/music/albums/fine-place-to-die.mp3",
        cover: "/assets/music/albums/WILDCHILD.jpg"
    },
    {
        id: "track-004",
        title: "bloodstream",
        artist: "Alyssa Grace",
        album: "splilling my guts",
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
        title: "Spark",
        artist: "Hisae",
        album: "Single",
        duration: "3:20",
        src: "/assets/music/singles/spark.mp3",
        cover: "/assets/music/singles/spark.png"
    }
];