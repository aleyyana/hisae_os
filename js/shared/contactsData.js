// =====================================================
// HISAE OS — SHARED CONTACTS
// This is the single source of truth for every contact.
// Phone and Messages use filtered views exported at the bottom.
// =====================================================

export const contacts = [
    {
        id: "hisae",
        name: "Hisae Kitagawa",
        number: "+81 90 1234 5678",
        initials: "H",
        color: "#9b7185",
        favorite: true,
        username: "",
        avatar: "",
        status: "Me",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "yuna",
        name: "Yuna Kim",
        number: "+81 80 2345 6789",
        initials: "Y",
        color: "#a6a0c8",
        favorite: true,
        username: "",
        avatar: "",
        status: "Friend",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "minji",
        name: "Minji Park",
        number: "+81 70 3456 7890",
        initials: "M",
        color: "#8b9e91",
        favorite: true,
        username: "",
        avatar: "",
        status: "Friend",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "sora",
        name: "Sora Lee",
        number: "+81 90 4567 8901",
        initials: "S",
        color: "#bd927e",
        favorite: false,
        username: "",
        avatar: "",
        status: "Friend",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "daniel",
        name: "Daniel Park",
        number: "+81 80 5678 9012",
        initials: "D",
        color: "#7f91ad",
        favorite: false,
        username: "",
        avatar: "",
        status: "Friend",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "rina",
        name: "Rina Choi",
        number: "+81 70 6789 0123",
        initials: "R",
        color: "#b78b9d",
        favorite: false,
        username: "",
        avatar: "",
        status: "Friend",
        about: "",
        showInPhone: true,
        showInMessages: false
    },
    {
        id: "contact-001",
        name: "Valentina",
        number: "",
        initials: "V",
        color: "#9b7185",
        favorite: false,
        username: "soulmate",
        avatar: "/assets/icons/contacts/valentina.jpg",
        status: "Best friend",
        about: "probably looking for coffee ♡",
        showInPhone: true,
        showInMessages: true
    },
    {
        id: "contact-002",
        name: "Dad",
        number: "",
        initials: "D",
        color: "#9b7185",
        favorite: false,
        username: "dad",
        avatar: "/assets/icons/contacts/dad.jpg",
        status: "father",
        about: "little things, big dreams.",
        showInPhone: true,
        showInMessages: true
    },
    {
        id: "contact-003",
        name: "Sakura",
        number: "",
        initials: "S",
        color: "#9b7185",
        favorite: false,
        username: "sakura",
        avatar: "/assets/icons/contacts/sakura.jpg",
        status: "Manager",
        about: "Working",
        showInPhone: true,
        showInMessages: true
    },
    {
        id: "contact-004",
        name: "Mom",
        number: "+81 90 0000 0000",
        initials: "M",
        color: "#777",
        favorite: false,
        username: "mom",
        avatar: "/assets/icons/contacts/mom.jpg",
        status: "Family",
        about: "",
        showInPhone: true,
        showInMessages: true
    }
];

// These are views of the same records above, not duplicate contact lists.
export const phoneContacts = contacts.filter(contact => contact.showInPhone);
export const messageContacts = contacts.filter(contact => contact.showInMessages);

export function getContactById(id) {
    return contacts.find(contact => contact.id === id) || null;
}

export function getPhoneContactById(id) {
    return phoneContacts.find(contact => contact.id === id) || null;
}

export function getMessageContactById(id) {
    return messageContacts.find(contact => contact.id === id) || null;
}
