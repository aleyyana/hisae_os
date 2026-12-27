
export const discordServers = [
    {
        id: "friends",
        name: "the little corner",
        shortName: "♡",
        description: "a little place for us",
        icon: "♡",
        channels: [
            { id: "general", name: "general", type: "text" },
            { id: "daily-chat", name: "daily-chat", type: "text" },
            { id: "photos", name: "photos", type: "text" },
            { id: "gaming", name: "gaming", type: "text" },
            { id: "voice-lounge", name: "voice-lounge", type: "voice" }
        ]
    },
    {
        id: "community",
        name: "offlinelove's room",
        shortName: "",
        icon: "/assets/images/avatar.jpg",
        description: "",
        icon: "✧",
        channels: [
            { id: "welcome", name: "welcome", type: "text" },
            { id: "announcements", name: "announcements", type: "text" },
            { id: "general-chat", name: "general-chat", type: "text" },
            { id: "fan-art", name: "fan-art", type: "text" },
            { id: "fashion", name: "fashion", type: "text" },
            { id: "music", name: "music", type: "text" }
        ]
    },
    {
        id: "creators",
        name: "creator lounge",
        shortName: "✿",
        description: "creatives supporting creatives",
        icon: "✿",
        channels: [
            { id: "introductions", name: "introductions", type: "text" },
            { id: "work-chat", name: "work-chat", type: "text" },
            { id: "collaborations", name: "collaborations", type: "text" },
            { id: "resources", name: "resources", type: "text" },
            { id: "off-topic", name: "off-topic", type: "text" }
        ]
    }
];

export const discordMembers = [
    {
        id: "hisae",
        name: "hisae",
        avatar: "/assets/images/contacts/hisae.jpg",
        status: "online",
        role: "owner"
    },
    {
        id: "yuna",
        name: "yuna",
        avatar: "/assets/images/contacts/yuna.jpg",
        status: "online",
        role: "member"
    },
    {
        id: "minji",
        name: "minji",
        avatar: "/assets/images/contacts/minji.jpg",
        status: "idle",
        role: "member"
    },
    {
        id: "sora",
        name: "sora",
        avatar: "/assets/images/contacts/sora.jpg",
        status: "online",
        role: "member"
    },
    {
        id: "daniel",
        name: "daniel",
        avatar: "/assets/images/contacts/daniel.jpg",
        status: "offline",
        role: "moderator"
    },
    {
        id: "rina",
        name: "rina",
        avatar: "/assets/images/contacts/rina.jpg",
        status: "online",
        role: "member"
    }
];

export const discordMessages = {
    "friends:general": [
        {
            id: "f-001",
            author: "yuna",
            date: "2026-12-19",
            time: "09:32",
            content: "good morning losers ♡"
        },
        {
            id: "f-002",
            author: "minji",
            date: "2026-12-19",
            time: "09:34",
            content: "it's literally 9am why are you awake"
        },
        {
            id: "f-003",
            author: "hisae",
            date: "2026-12-19",
            time: "09:36",
            content: "some of us have responsibilities unfortunately"
        },
        {
            id: "f-004",
            author: "yuna",
            date: "2026-12-19",
            time: "09:37",
            content: "you have a photoshoot tomorrow. go back to sleep."
        },
        {
            id: "f-005",
            author: "sora",
            date: "2026-12-19",
            time: "09:41",
            content: "wait are we still going to that café on friday?"
        },
        {
            id: "f-006",
            author: "hisae",
            date: "2026-12-19",
            time: "09:43",
            content: "YES. nobody is cancelling this time."
        }
    ],

    "friends:daily-chat": [
        {
            id: "f-007",
            author: "minji",
            date: "2026-12-18",
            time: "20:14",
            content: "i finally finished decorating my room"
        },
        {
            id: "f-008",
            author: "hisae",
            date: "2026-12-18",
            time: "20:16",
            content: "SHOW US"
        },
        {
            id: "f-009",
            author: "minji",
            date: "2026-12-18",
            time: "20:18",
            content: "wait let me clean the mess first 😭"
        }
    ],

    "friends:photos": [
        {
            id: "f-010",
            author: "yuna",
            date: "2026-12-17",
            time: "18:42",
            content: "some pictures from our little coffee date ♡"
        },
        {
            id: "f-011",
            author: "hisae",
            date: "2026-12-17",
            time: "18:44",
            content: "the lighting was SO pretty that day"
        }
    ],

    "friends:gaming": [
        {
            id: "f-012",
            author: "sora",
            date: "2026-12-16",
            time: "22:08",
            content: "anyone up for a game tonight?"
        },
        {
            id: "f-013",
            author: "hisae",
            date: "2026-12-16",
            time: "22:10",
            content: "give me 10 minutes"
        },
        {
            id: "f-014",
            author: "yuna",
            date: "2026-12-16",
            time: "22:11",
            content: "she says 10 minutes. see you in an hour."
        }
    ],

    "community:welcome": [
        {
            id: "c-001",
            author: "hisae",
            date: "2026-12-01",
            time: "12:00",
            content: "welcome to my little corner of the internet ♡ be kind to each other and have fun!"
        },
        {
            id: "c-002",
            author: "rina",
            date: "2026-12-01",
            time: "12:08",
            content: "so happy to be here!! i've been following your videos for so long"
        }
    ],

    "community:announcements": [
        {
            id: "c-003",
            author: "hisae",
            date: "2026-12-15",
            time: "17:30",
            content: "little update! the next youtube video will be up this weekend. thank you for being patient with me ♡"
        }
    ],

    "community:general-chat": [
        {
            id: "c-004",
            author: "rina",
            date: "2026-12-19",
            time: "14:02",
            content: "what's everyone's favourite hisae video?"
        },
        {
            id: "c-005",
            author: "member_204",
            date: "2026-12-19",
            time: "14:06",
            content: "the kyoto vlog!! i watch it whenever i need comfort"
        },
        {
            id: "c-006",
            author: "hisae",
            date: "2026-12-19",
            time: "14:12",
            content: "that makes me so happy you have no idea 🥹"
        }
    ],

    "community:fan-art": [
        {
            id: "c-007",
            author: "rina",
            date: "2026-12-12",
            time: "19:20",
            content: "made a little illustration inspired by your winter outfit!! hope you like it ♡"
        }
    ],

    "creators:introductions": [
        {
            id: "cr-001",
            author: "daniel",
            date: "2026-12-10",
            time: "11:00",
            content: "Welcome everyone! Feel free to introduce yourself and share what you're currently working on."
        },
        {
            id: "cr-002",
            author: "hisae",
            date: "2026-12-10",
            time: "11:12",
            content: "hi! i'm hisae, a lifestyle and fashion creator based in seoul. happy to be here!"
        }
    ],

    "creators:work-chat": [
        {
            id: "cr-003",
            author: "daniel",
            date: "2026-12-18",
            time: "15:30",
            content: "Reminder: the January campaign briefs should be finalised before the end of the month."
        },
        {
            id: "cr-004",
            author: "hisae",
            date: "2026-12-18",
            time: "15:35",
            content: "mine is already in progress! just waiting for the final visual references."
        }
    ],

    "creators:collaborations": [
        {
            id: "cr-005",
            author: "rina",
            date: "2026-12-14",
            time: "16:20",
            content: "anyone interested in doing a little winter styling project together?"
        },
        {
            id: "cr-006",
            author: "hisae",
            date: "2026-12-14",
            time: "16:42",
            content: "that sounds so cute! i'd love to hear more"
        }
    ]
};

export const discordReactions = {
    "f-006": ["♡ 2", "😭 3"],
    "c-006": ["♡ 12", "🥹 5"],
    "cr-006": ["♡ 4"]
};
