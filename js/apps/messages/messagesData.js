
export const messageContacts = [
    {
        id: "contact-001",
        name: "Yuna",
        username: "yuna",
        avatar: "/assets/images/contacts/yuna.jpg",
        status: "Best friend",
        about: "probably looking for coffee ♡"
    },
    {
        id: "contact-002",
        name: "Minji",
        username: "minji",
        avatar: "/assets/images/contacts/minji.jpg",
        status: "Friend",
        about: "little things, big dreams."
    },
    {
        id: "contact-003",
        name: "Daniel",
        username: "daniel",
        avatar: "/assets/images/contacts/daniel.jpg",
        status: "Manager",
        about: "Working"
    },
    {
        id: "contact-004",
        name: "Mom",
        username: "mom",
        avatar: "/assets/images/contacts/mom.jpg",
        status: "Family",
        about: ""
    },
    {
        id: "contact-005",
        name: "Sora",
        username: "sora",
        avatar: "/assets/images/contacts/sora.jpg",
        status: "Friend",
        about: "♡"
    }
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
                sender: "contact-002",
                date: "2026-12-18",
                time: "18:21",
                type: "text",
                content: "did you see the pictures i sent you?"
            },
            {
                id: "msg-008",
                sender: "me",
                date: "2026-12-18",
                time: "18:23",
                type: "text",
                content: "YES the second one is so pretty"
            },
            {
                id: "msg-009",
                sender: "contact-002",
                date: "2026-12-18",
                time: "18:24",
                type: "text",
                content: "i knew you'd like it hahaha"
            },
            {
                id: "msg-010",
                sender: "contact-002",
                date: "2026-12-18",
                time: "18:25",
                type: "text",
                content: "we should go there together next time"
            },
            {
                id: "msg-011",
                sender: "me",
                date: "2026-12-18",
                time: "18:27",
                type: "text",
                content: "it's a date ♡"
            }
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
            }
        ]
    },
    {
        id: "conversation-005",
        contactId: "contact-005",
        pinned: false,
        muted: false,
        messages: [
            {
                id: "msg-018",
                sender: "me",
                date: "2026-12-16",
                time: "15:40",
                type: "text",
                content: "are we still meeting on friday?"
            },
            {
                id: "msg-019",
                sender: "contact-005",
                date: "2026-12-16",
                time: "15:42",
                type: "text",
                content: "of course!! i found a new little café"
            },
            {
                id: "msg-020",
                sender: "contact-005",
                date: "2026-12-16",
                time: "15:43",
                type: "text",
                content: "sending you the address later"
            },
            {
                id: "msg-021",
                sender: "me",
                date: "2026-12-16",
                time: "15:44",
                type: "text",
                content: "can't wait ♡"
            }
        ]
    }
];
