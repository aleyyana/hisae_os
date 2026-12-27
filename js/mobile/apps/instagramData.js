
export const instagramProfile = {
    username: "offlinelove",
    name: "Hisae",
    avatar: "/assets/images/instagram/avatar.jpg",
    bio: "living in my own little world ♡",
    category: "Digital creator",
    posts: 248,
    followers: "128.4K",
    following: 892,
    website: "hisae.local",
    verified: true,
};

export const instagramStories = [
    {
        id: "story-001",
        username: "Your story",
        image: "/assets/images/instagram/stories/story-01.jpg",
        isOwn: true,
        viewed: false,
    },
    {
        id: "story-002",
        username: "yuna",
        image: "/assets/images/instagram/stories/story-02.jpg",
        viewed: false,
    },
    {
        id: "story-003",
        username: "minji",
        image: "/assets/images/instagram/stories/story-03.jpg",
        viewed: false,
    },
    {
        id: "story-004",
        username: "daniel",
        image: "/assets/images/instagram/stories/story-04.jpg",
        viewed: true,
    },
    {
        id: "story-005",
        username: "sora",
        image: "/assets/images/instagram/stories/story-05.jpg",
        viewed: false,
    },
];

export const instagramHighlights = [
    {
        id: "highlight-001",
        title: "daily",
        image: "/assets/images/instagram/highlights/daily.jpg",
    },
    {
        id: "highlight-002",
        title: "beauty",
        image: "/assets/images/instagram/highlights/beauty.jpg",
    },
    {
        id: "highlight-003",
        title: "travel",
        image: "/assets/images/instagram/highlights/travel.jpg",
    },
    {
        id: "highlight-004",
        title: "work",
        image: "/assets/images/instagram/highlights/work.jpg",
    },
    {
        id: "highlight-005",
        title: "friends",
        image: "/assets/images/instagram/highlights/friends.jpg",
    },
];

export const instagramPosts = [
    {
        id: "post-001",
        username: "offlinelove",
        avatar: instagramProfile.avatar,
        location: "Seoul, South Korea",
        image: "/assets/images/instagram/posts/post-01.jpg",
        caption: "a little moment for myself ♡",
        likes: 18432,
        comments: [
            { username: "yuna", text: "prettiest girl ever" },
            { username: "minji", text: "miss you already!!" },
        ],
        date: "December 22, 2026",
        liked: false,
        saved: false,
    },
    {
        id: "post-002",
        username: "offlinelove",
        avatar: instagramProfile.avatar,
        location: "Tokyo, Japan",
        image: "/assets/images/instagram/posts/post-02.jpg",
        caption: "coffee, shopping and a little bit of chaos.",
        likes: 12681,
        comments: [
            { username: "sora", text: "take me with you next time" },
        ],
        date: "December 19, 2026",
        liked: false,
        saved: true,
    },
    {
        id: "post-003",
        username: "offlinelove",
        avatar: instagramProfile.avatar,
        location: "Studio Lumière",
        image: "/assets/images/instagram/posts/post-03.jpg",
        caption: "work days lately. so grateful for everything.",
        likes: 23109,
        comments: [
            { username: "daniel", text: "Great work today!" },
            { username: "yuna", text: "my hardworking girl ♡" },
        ],
        date: "December 16, 2026",
        liked: false,
        saved: false,
    },
    {
        id: "post-004",
        username: "offlinelove",
        avatar: instagramProfile.avatar,
        location: "At home",
        image: "/assets/images/instagram/posts/post-04.jpg",
        caption: "slow mornings are the best mornings.",
        likes: 15720,
        comments: [],
        date: "December 12, 2026",
        liked: false,
        saved: false,
    },
    {
        id: "post-005",
        username: "offlinelove",
        avatar: instagramProfile.avatar,
        location: "Paris, France",
        image: "/assets/images/instagram/posts/post-05.jpg",
        caption: "somewhere between work and daydreaming.",
        likes: 28904,
        comments: [
            { username: "minji", text: "this outfit!!" },
        ],
        date: "December 08, 2026",
        liked: false,
        saved: false,
    },
];
