
export const noteCategories = [
    { id: "personal", name: "Personal", icon: "♡" },
    { id: "work", name: "Work", icon: "▤" },
    { id: "content", name: "Content", icon: "✧" },
    { id: "ideas", name: "Ideas", icon: "☾" }
];

export const notes = [
    {
        id: "note-001",
        title: "little things to remember",
        category: "personal",
        date: "2026-12-19",
        pinned: true,
        preview: "A few things I don't want to forget.",
        content: `
            <p>Little things I don't want to forget.</p>
            <ul>
                <li>Buy flowers for the living room.</li>
                <li>Call the hair salon next week.</li>
                <li>Print the photos from Kyoto.</li>
                <li>Get a new notebook.</li>
            </ul>
            <p>Remember to slow down sometimes.</p>
        `
    },
    {
        id: "note-002",
        title: "january content ideas",
        category: "content",
        date: "2026-12-18",
        pinned: true,
        preview: "Ideas for the first month of the year.",
        content: `
            <p>January content planning ♡</p>
            <h3>YouTube</h3>
            <ul>
                <li>A week in my life</li>
                <li>Winter wardrobe essentials</li>
                <li>My current favourites</li>
            </ul>
            <h3>TikTok / Reels</h3>
            <ul>
                <li>Get ready with me</li>
                <li>Little café recommendations</li>
                <li>January photo dump</li>
            </ul>
        `
    },
    {
        id: "note-003",
        title: "brand collaboration",
        category: "work",
        date: "2026-12-17",
        pinned: false,
        preview: "Details and things to check before replying.",
        content: `
            <p>Brand collaboration — December</p>
            <p>Things to check before confirming:</p>
            <ul>
                <li>Deliverables and deadlines</li>
                <li>Usage rights</li>
                <li>Exclusivity period</li>
                <li>Payment terms</li>
            </ul>
            <p>Don't forget to ask about the final campaign brief.</p>
        `
    },
    {
        id: "note-004",
        title: "places I want to visit",
        category: "ideas",
        date: "2026-12-14",
        pinned: false,
        preview: "A small travel wishlist.",
        content: `
            <p>Places I want to visit someday.</p>
            <ul>
                <li>Kyoto — during autumn</li>
                <li>Paris — a weekend without plans</li>
                <li>Copenhagen — little cafés and design shops</li>
                <li>London — museums and bookstores</li>
            </ul>
        `
    },
    {
        id: "note-005",
        title: "things to film this week",
        category: "content",
        date: "2026-12-12",
        pinned: false,
        preview: "Small clips I can collect throughout the week.",
        content: `
            <p>Little moments to film:</p>
            <ul>
                <li>Morning coffee</li>
                <li>Getting ready</li>
                <li>Walking around the city</li>
                <li>Behind the scenes at the studio</li>
                <li>Evening routine</li>
            </ul>
        `
    },
    {
        id: "note-006",
        title: "a thought",
        category: "personal",
        date: "2026-11-30",
        pinned: false,
        preview: "Something I wrote down after coming home.",
        content: `
            <p>Sometimes I think I spend so much time
            trying to make everything look beautiful
            that I forget I am allowed to have ordinary days.</p>
            <p>Maybe ordinary is not such a bad thing.</p>
        `
    }
];
