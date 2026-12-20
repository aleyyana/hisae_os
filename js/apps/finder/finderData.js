
/* =========================================
   HISAE OS — FINDER DATA
   Virtual file system
========================================= */

export const finderData = {
    home: {
        id: "home",
        name: "Hisae's MacBook",
        type: "folder",
        children: [
            {
                id: "desktop",
                name: "Desktop",
                type: "folder",
                modified: "Today",
                children: [
                    {
                        id: "welcome",
                        name: "Welcome.txt",
                        type: "file",
                        extension: "txt",
                        modified: "Today",
                        size: "2 KB",
                        content: "Welcome to Hisae OS ♡\n\nYour little digital world starts here."
                    },
                    {
                        id: "inspiration",
                        name: "Inspiration",
                        type: "folder",
                        modified: "Today",
                        children: []
                    }
                ]
            },
            {
                id: "documents",
                name: "Documents",
                type: "folder",
                modified: "Yesterday",
                children: [
                    {
                        id: "diary",
                        name: "Personal Diary",
                        type: "folder",
                        modified: "Yesterday",
                        children: [
                            {
                                id: "diary-entry",
                                name: "Dear Diary.txt",
                                type: "file",
                                extension: "txt",
                                modified: "Today",
                                size: "1 KB",
                                content: "A little space for your thoughts, memories and secrets. ♡"
                            }
                        ]
                    },
                    {
                        id: "projects",
                        name: "Creative Projects",
                        type: "folder",
                        modified: "Today",
                        children: []
                    },
                    {
                        id: "cv",
                        name: "CV.pdf",
                        type: "file",
                        extension: "pdf",
                        modified: "Yesterday",
                        size: "245 KB"
                    }
                ]
            },
            {
                id: "downloads",
                name: "Downloads",
                type: "folder",
                modified: "Today",
                children: []
            },
            {
                id: "pictures",
                name: "Pictures",
                type: "folder",
                modified: "Yesterday",
                children: [
                    {
                        id: "daily-life",
                        name: "Daily Life",
                        type: "folder",
                        modified: "Today",
                        children: [
                            {
                                id: "daily-001",
                                name: "slow-morning.jpg",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 18, 2026",
                                size: "2.4 MB",
                                src: "/assets/images/finder/daily-life/slow-morning.jpg",
                                alt: "A quiet morning at home",
                                caption: "A slow morning ♡"
                            },
                            {
                                id: "daily-002",
                                name: "coffee-break.jpg",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 16, 2026",
                                size: "1.9 MB",
                                src: "/assets/images/finder/daily-life/coffee-break.jpg",
                                alt: "Coffee on a table",
                                caption: "Coffee break"
                            }
                        ]
                    },
                    {
                        id: "photoshoots",
                        name: "Photoshoots",
                        type: "folder",
                        modified: "Yesterday",
                        children: [
                            {
                                id: "shoot-001",
                                name: "studio-look-01.jpg",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 12, 2026",
                                size: "3.1 MB",
                                src: "/assets/images/finder/photoshoots/studio-look-01.jpg",
                                alt: "Studio fashion portrait",
                                caption: "Studio shoot — December"
                            }
                        ]
                    },
                    {
                        id: "friends",
                        name: "Friends",
                        type: "folder",
                        modified: "Last week",
                        children: []
                    },
                    {
                        id: "memories",
                        name: "Memories",
                        type: "folder",
                        modified: "Last month",
                        children: []
                    }
                ]
            },
            {
                id: "music",
                name: "Music",
                type: "folder",
                modified: "Today",
                children: [
                    {
                        id: "playlist",
                        name: "My Playlist",
                        type: "folder",
                        modified: "Today",
                        children: []
                    }
                ]
            }
        ]
    }
};

export const finderFavorites = [
    { id: "home", name: "Home", icon: "⌂" },
    { id: "desktop", name: "Desktop", icon: "▧" },
    { id: "documents", name: "Documents", icon: "▤" },
    { id: "downloads", name: "Downloads", icon: "↓" },
    { id: "pictures", name: "Pictures", icon: "♡" },
    { id: "music", name: "Music", icon: "♫" }
];
