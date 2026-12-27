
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
                                name: "Dear Nagisa.txt",
                                type: "file",
                                extension: "txt",
                                modified: "Today",
                                size: "1 KB",
                                content: `
                                   for the sinner, I have preached. And I'm sorry Nagisa, I wasn't able to protect your heart.
                                `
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
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 18, 2026",
                                size: "2.4 MB",
                                src: "/assets/images/finder/dailyLife/hisae_2.jpg",
                                alt: "A quiet morning at home",
                                caption: "A slow morning ♡"
                            },
                            {
                                id: "daily-002",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 16, 2026",
                                size: "1.9 MB",
                                src: "/assets/images/finder/dailyLife/hisae_3.jpg",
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
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 12, 2026",
                                size: "3.1 MB",
                                src: "/assets/images/finder/photoshoots/hisae_7.jpg",
                                alt: "Studio fashion portrait",
                                caption: "Studio shoot — December"
                            },
                            {
                                id:"shoot-002",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 10, 2026",
                                size: "2.8 MB",
                                src: "/assets/images/finder/photoshoots/hisae_8.jpg",
                                alt: "Studio fashion portrait",
                                caption: "Studio shoot — July"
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
