/* =========================================
   HISAE OS — PHOTOS LIBRARY
========================================= */

export const photoAlbums = [
    {
        id: "all",
        name: "Library",
        icon: "▦"
    },
    {
        id: "daily-life",
        name: "Daily Life",
        icon: "♡"
    },
    {
        id: "photoshoots",
        name: "Photoshoots",
        icon: "✧"
    },
    {
        id: "friends",
        name: "Friends",
        icon: "♧"
    },
    {
        id: "travel",
        name: "Travel",
        icon: "⌖"
    },
    {
        id: "memories",
        name: "Memories",
        icon: "☾"
    },
    {
        id: "favorites",
        name: "Favorites",
        icon: "♥"
    }
];


export const photos = [

    // DAILY LIFE

    {
        id: "photo-001",
        name: "airpods.jpg",
        src: "/assets/images/finder/dailyLife/hisae_1.jpg",
        album: "daily-life",
        date: "2026-12-18",
        location: "Seoul, South Korea",
        caption: "A new airpods case",
        description: "A sleek new case for my airpods.",
        favorite: true
    },

    {
        id: "photo-002",
        name: "coffee-break.jpg",
        src: "/assets/images/finder/daily-life/coffee-break.jpg",
        album: "daily-life",
        date: "2026-12-16",
        location: "Tokyo, Japan",
        caption: "Coffee break",
        description: "Coffee and a little break between projects.",
        favorite: false
    },


    // PHOTOSHOOTS

    {
        id: "photo-003",
        name: "studio-look-01.jpg",
        src: "/assets/images/finder/photoshoots/studio-look-01.jpg",
        album: "photoshoots",
        date: "2026-12-12",
        location: "Tokyo, Japan",
        caption: "Studio shoot — December",
        description: "December fashion editorial.",
        favorite: true
    },


    // FRIENDS

    {
        id: "photo-004",
        name: "friends-night.jpg",
        src: "/assets/images/finder/friends/friends-night.jpg",
        album: "friends",
        date: "2026-11-28",
        location: "Tokyo, Japan",
        caption: "A night with my favorite people",
        description: "An evening spent with friends.",
        favorite: false
    },


    // TRAVEL

    {
        id: "photo-005",
        name: "weekend-away.jpg",
        src: "/assets/images/finder/travel/weekend-away.jpg",
        album: "travel",
        date: "2026-10-21",
        location: "Kyoto, Japan",
        caption: "A little weekend away",
        description: "A few days away from the city.",
        favorite: true
    },


    // MEMORIES

    {
        id: "photo-006",
        name: "old-summer.jpg",
        src: "/assets/images/finder/memories/old-summer.jpg",
        album: "memories",
        date: "2019-08-14",
        location: "Japan",
        caption: "Summer, 2019",
        description: "An old photograph from the archive.",
        favorite: false
    }

];
