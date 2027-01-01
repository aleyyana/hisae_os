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
            title: "My reckless abandon",
            artist: "Bella Kay",
            year: 2026,
            cover: "/assets/music/albums/my-reckless-abandon.jpg",
            tracks: ["track-004", "track-005"]
        },
        {
            id: "album-003",
            title: "spilling my guts",
            artist: "Alyssa Grace",
            year: 2026,
            cover: "/assets/music/albums/spilling-my-guts.jpg",
            tracks: ["track-006", "track-007"]
        }
    ],

    singles: [
        {
            id: "single-001",
            title: "Spark",
            artist: "Hisae",
            year: 2026,
            cover: "/assets/music/singles/spark.png",
            track: "track-008"
        }
    ],

    playlists: [
        {
            id: "playlist-001",
            title: "late night thoughts",
            description: "For the quiet hours.",
            cover: "/assets/music/playlists/late-night-thoughts.jpg",
            tracks: ["track-001", "track-004"]
        },
        {
            id: "playlist-002",
            title: "soft mornings",
            description: "Slow mornings and warm coffee.",
            cover: "/assets/music/playlists/about-you.jpg",
            tracks: ["track-002", "track-005", "track-006", "track-007", "track-003"]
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
        cover: "/assets/music/albums/wildchild.jpg"
    },
    {
        id: "track-002",
        title: "SAME STARS",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "3:19",
        src: "/assets/music/albums/same-stars.mp3",
        cover: "/assets/music/albums/wildchild.jpg"
    },
    {
        id: "track-003",
        title: "Fine Place to Die",
        artist: "Alex Warren",
        album: "WILDCHILD",
        duration: "3:07",
        src: "/assets/music/albums/fine-place-to-die.mp3",
        cover: "/assets/music/albums/wildchild.jpg"
    },
    {
        id: "track-004",
        title: "iloveitiloveit",
        artist: "Bella Kay",
        album: "My reckless abandon",
        duration: "3:03",
        src: "/assets/music/albums/iloveitiloveit.mp3",
        cover: "/assets/music/albums/my-reckless-abandon.jpg"
    },
    {
        id: "track-005",
        title: "i deserve better",
        artist: "Bella Kay",
        album: "My reckless abandon",
        duration: "3:17",
        src: "/assets/music/albums/i-deserve-better.mp3",
        cover: "/assets/music/albums/my-reckless-abandon.jpg"
    },
    {
        id: "track-006",
        title:"bloodstream",
        artist: "Alyssa Grace",
        album: "spilling my guts",
        duration: "2:57",
        src: "/assets/music/albums/bloodstream.mp3",
        cover: "/assets/music/albums/sgiupilling-my-guts.jpg"

    },
        {
        id: "track-007",
        title:"spilling guts",
        artist: "Alyssa Grace",
        album: "spilling my guts",
        duration: "3:35",
        src: "/assets/music/albums/spilling-my-guts.mp3",
        cover: "/assets/music/albums/spilling-my-guts.jpg"

    },
    {
        id: "track-008",
        title: "Spark",
        artist: "Hisae",
        album: "Single",
        duration: "3:21",
        src: "/assets/music/singles/spark.mp3",
        cover: "/assets/music/singles/spark.png"
    }
];