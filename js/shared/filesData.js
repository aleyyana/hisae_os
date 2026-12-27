
export const filesData = [
    {
        id: "personal",
        name: "Personal",
        type: "folder",
        icon: "folder",
        color: "#D8B8C8",
        parent: null,
        items: [
            {
                id: "hisae-diary",
                name: "My Diary",
                type: "folder",
                icon: "folder",
                color: "#E8C6D5",
                parent: "personal",
                items: []
            },
            {
                id: "memories",
                name: "Memories",
                type: "folder",
                icon: "folder",
                color: "#C9B9D9",
                parent: "personal",
                items: []
            }
        ]
    },

    {
        id: "content",
        name: "Content",
        type: "folder",
        icon: "folder",
        color: "#B9C9D8",
        parent: null,
        items: []
    },

    {
        id: "work",
        name: "Work",
        type: "folder",
        icon: "folder",
        color: "#C5D2B8",
        parent: null,
        items: []
    },

    {
        id: "archive",
        name: "Archive",
        type: "folder",
        icon: "folder",
        color: "#D8C8B8",
        parent: null,
        items: []
    },

    {
        id: "private",
        name: "Private",
        type: "folder",
        icon: "lock",
        color: "#C7A9B8",
        parent: null,
        items: []
    }
];
