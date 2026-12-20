
export const calendarCategories = {
    content: {
        label: "Content",
        color: "#A8757D"
    },
    personal: {
        label: "Personal",
        color: "#C5A982"
    },
    work: {
        label: "Work",
        color: "#8D777F"
    },
    social: {
        label: "Social",
        color: "#B98F91"
    }
};

export const calendarEvents = [
    {
        id: "event-001",
        title: "Winter Collection Photoshoot",
        date: "2026-12-21",
        startTime: "14:00",
        endTime: "17:00",
        category: "content",
        location: "Photography Studio, Seoul",
        description: "Winter collection editorial photoshoot.",
        notes: "Bring the beige outfit, accessories and makeup kit."
    },
    {
        id: "event-002",
        title: "Content Planning",
        date: "2026-12-22",
        startTime: "10:00",
        endTime: "11:30",
        category: "work",
        location: "Home",
        description: "Plan upcoming social media content.",
        notes: "Review the December schedule and prepare January ideas."
    },
    {
        id: "event-003",
        title: "Dinner with Friends",
        date: "2026-12-23",
        startTime: "19:00",
        endTime: "21:00",
        category: "social",
        location: "Seoul",
        description: "Dinner with friends.",
        notes: "A little catch-up before Christmas."
    },
    {
        id: "event-004",
        title: "Christmas",
        date: "2026-12-25",
        startTime: null,
        endTime: null,
        category: "personal",
        location: "Home",
        description: "Christmas day.",
        notes: "A quiet day."
    }
];
