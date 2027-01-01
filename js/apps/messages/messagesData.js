
export const messageContacts = [
    {
        id: "contact-001",
        name: "Valentina",
        username: "soulmate",
        avatar: "/assets/icons/contacts/valentina.jpg",
        status: "Best friend",
        about: "probably looking for coffee ♡"
    },
    {
        id: "contact-002",
        name: "Dad",
        username: "dad",
        avatar: "/assets/icons/contacts/dad.jpg",
        status: "father",
        about: "little things, big dreams."
    },
    {
        id: "contact-003",
        name: "Sakura",
        username: "sakura",
        avatar: "/assets/icons/contacts/sakura.jpg",
        status: "Manager",
        about: "Working"
    },
    {
        id: "contact-004",
        name: "Mom",
        username: "mom",
        avatar: "/assets/icons/contacts/mom.jpg",
        status: "Family",
        about: ""
    },

];

export const conversations = [
    {
        id: "conversation-001",
        contactId: "contact-001",
        pinned: true,
        muted: false,
        messages: [
            {
                id: "msg-001",
                sender: "contact-001",
                date: "2026-12-19",
                time: "09:42",
                type: "text",
                content: "are you awake?"
            },
            {
                id: "msg-002",
                sender: "me",
                date: "2026-12-19",
                time: "09:44",
                type: "text",
                content: "unfortunately yes 😭"
            },
            {
                id: "msg-003",
                sender: "contact-001",
                date: "2026-12-19",
                time: "09:45",
                type: "text",
                content: "coffee. now. get dressed"
            },
            {
                id: "msg-004",
                sender: "me",
                date: "2026-12-19",
                time: "09:47",
                type: "text",
                content: "you're so demanding"
            },
            {
                id: "msg-005",
                sender: "contact-001",
                date: "2026-12-19",
                time: "09:48",
                type: "text",
                content: "and yet you love me"
            },
            {
                id: "msg-006",
                sender: "me",
                date: "2026-12-19",
                time: "09:49",
                type: "text",
                content: "unfortunately yes ♡"
            }
        ]
    },
    {
        id: "conversation-002",
        contactId: "contact-002",
        pinned: false,
        muted: false,
        messages: [
            {
                id: "msg-007",
                sender: "me",
                date: "2026-12-18",
                time: "02:21",
                type: "text",
                content: "i miss you dad",
            },
            {
                id: "msg-008",
                sender: "me", 
                date: "2026-12-18",
                time: "02:21",
                type: "text",
                content: "i feel like the world is moving too fast and i can't keep up",
            },
            {
                id: "msg-009",
                sender: "me", 
                date: "2026-12-18",
                time: "02:22",
                type: "text",
                content: "Can't you just come back to hug me please",
            },
            {
                id: "msg-010",
                sender: "me", 
                date: "2026-12-18",
                time: "02:23",
                type: "text",
                content: "I'm sorry I didn't see your pain.",
            },
            {
                id: "msg-011",
                sender: "me", 
                date: "2026-12-18",
                time: "02:24",
                type: "text",
                content: "Rest assured, I'll make you proud.",
            },

        ]
    },
    {
        id: "conversation-003",
        contactId: "contact-003",
        pinned: false,
        muted: false,
        messages: [
            {
                id: "msg-012",
                sender: "contact-003",
                date: "2026-12-19",
                time: "11:05",
                type: "text",
                content: "Hi Hisae! The brand confirmed the January campaign."
            },
            {
                id: "msg-013",
                sender: "me",
                date: "2026-12-19",
                time: "11:08",
                type: "text",
                content: "That's great! Have they sent the final brief?"
            },
            {
                id: "msg-014",
                sender: "contact-003",
                date: "2026-12-19",
                time: "11:10",
                type: "text",
                content: "Just received it. I'll forward everything to you this afternoon."
            },
            {
                id: "msg-015",
                sender: "me",
                date: "2026-12-19",
                time: "11:12",
                type: "text",
                content: "Perfect, thank you!"
            }
        ]
    },
    {
        id: "conversation-004",
        contactId: "contact-004",
        pinned: false,
        muted: true,
        messages: [
            {
                id: "msg-016",
                sender: "contact-004",
                date: "2026-11-28",
                time: "20:14",
                type: "text",
                content: "It's been a while. I hope you're doing well."
            },
            {
                id: "msg-017",
                sender: "contact-004",
                date: "2026-11-29",
                time: "08:32",
                type: "text",
                content: "I'd like us to talk sometime."
            },
            {
                id: "msg-022",
                sender: "contact-004",
                date: "2026-11-29",
                time: "10:00",
                type: "text",
                content: "Please, answer me."
            }
        ]
    },

];
