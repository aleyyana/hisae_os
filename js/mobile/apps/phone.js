
const phoneContacts = [
    {
        id: "hisae",
        name: "Hisae Kitagawa",
        number: "+81 90 1234 5678",
        initials: "H",
        color: "#9b7185",
        favorite: true
    },
    {
        id: "yuna",
        name: "Yuna Kim",
        number: "+81 80 2345 6789",
        initials: "Y",
        color: "#a6a0c8",
        favorite: true
    },
    {
        id: "minji",
        name: "Minji Park",
        number: "+81 70 3456 7890",
        initials: "M",
        color: "#8b9e91",
        favorite: true
    },
    {
        id: "sora",
        name: "Sora Lee",
        number: "+81 90 4567 8901",
        initials: "S",
        color: "#bd927e",
        favorite: false
    },
    {
        id: "daniel",
        name: "Daniel Park",
        number: "+81 80 5678 9012",
        initials: "D",
        color: "#7f91ad",
        favorite: false
    },
    {
        id: "rina",
        name: "Rina Choi",
        number: "+81 70 6789 0123",
        initials: "R",
        color: "#b78b9d",
        favorite: false
    },
    {
        id: "mom",
        name: "Mom",
        number: "+81 90 0000 0000",
        initials: "M",
        color: "#777",
        favorite: false
    }
];

const phoneInitialRecents = [
    { contactId: "yuna", type: "incoming", date: "Today", time: "14:32" },
    { contactId: "daniel", type: "outgoing", date: "Today", time: "11:08" },
    { contactId: "mom", type: "missed", date: "Yesterday", time: "21:46" },
    { contactId: "sora", type: "incoming", date: "Yesterday", time: "18:20" },
    { contactId: "minji", type: "outgoing", date: "Dec 24", time: "16:05" }
];

let phoneActiveTab = "favorites";
let phoneSearch = "";
let phoneSelectedContact = null;
let phoneActiveCall = null;
let phoneRecents = [...phoneInitialRecents];
let phoneDialNumber = "";

function phoneEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getPhoneContact(id) {
    return phoneContacts.find(contact => contact.id === id);
}

function phoneAvatar(contact, large = false) {
    return `
        <div class="phone-avatar ${large ? "large" : ""}"
             style="--avatar-color:${contact.color}">
            ${phoneEscape(contact.initials)}
        </div>
    `;
}

function phoneContactRow(contact) {
    return `
        <button class="phone-contact-row"
                data-phone-contact="${contact.id}">
            ${phoneAvatar(contact)}

            <span class="phone-contact-info">
                <strong>${phoneEscape(contact.name)}</strong>
                <small>${phoneEscape(contact.number)}</small>
            </span>

            <span class="phone-contact-arrow">›</span>
        </button>
    `;
}

function phoneHeader() {
    return `
        <header class="phone-header">
            <span>Phone</span>
            <button data-phone-tab="contacts">Contacts</button>
        </header>
    `;
}

function phoneTabs() {
    const tabs = [
        ["favorites", "☆", "Favorites"],
        ["recents", "◷", "Recents"],
        ["contacts", "♙", "Contacts"],
        ["keypad", "▦", "Keypad"]
    ];

    return `
        <nav class="phone-tabs">
            ${tabs.map(([id, icon, label]) => `
                <button data-phone-tab="${id}"
                    class="${phoneActiveTab === id ? "active" : ""}">
                    <span>${icon}</span>
                    ${label}
                </button>
            `).join("")}
        </nav>
    `;
}

function phoneFavorites() {
    const favorites = phoneContacts.filter(contact => contact.favorite);

    return `
        <section class="phone-page">
            <h2>Favorites</h2>

            <div class="phone-favorites-grid">
                ${favorites.map(contact => `
                    <button class="phone-favorite"
                        data-phone-contact="${contact.id}">
                        ${phoneAvatar(contact)}
                        <strong>${phoneEscape(contact.name.split(" ")[0])}</strong>
                    </button>
                `).join("")}
            </div>

            <h3>Suggested</h3>

            ${phoneContacts
                .filter(contact => !contact.favorite)
                .slice(0, 3)
                .map(phoneContactRow).join("")}
        </section>
    `;
}

function phoneRecentsView() {
    return `
        <section class="phone-page">
            <h2>Recents</h2>

            ${phoneRecents.map(call => {
                const contact = getPhoneContact(call.contactId);
                if (!contact) return "";

                const label = {
                    incoming: "↙ Incoming call",
                    outgoing: "↗ Outgoing call",
                    missed: "↙ Missed call"
                }[call.type];

                return `
                    <div class="phone-recent-row">
                        ${phoneAvatar(contact)}

                        <button data-phone-contact="${contact.id}"
                            class="phone-recent-info">
                            <strong class="${call.type === "missed" ? "missed" : ""}">
                                ${phoneEscape(contact.name)}
                            </strong>
                            <small>${label}</small>
                        </button>

                        <span class="phone-recent-time">
                            ${call.date}<br>${call.time}
                        </span>

                        <button class="phone-call-icon"
                            data-phone-call="${contact.id}">☎</button>
                    </div>
                `;
            }).join("")}
        </section>
    `;
}

function phoneContactsView() {
    const query = phoneSearch.toLowerCase();

    const filtered = phoneContacts.filter(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.number.includes(query)
    );

    return `
        <section class="phone-page">
            <h2>Contacts</h2>

            <input
                class="phone-search"
                type="search"
                placeholder="Search contacts"
                value="${phoneEscape(phoneSearch)}"
                data-phone-search
            >

            <div class="phone-contact-list">
                ${filtered.length
                    ? filtered.map(phoneContactRow).join("")
                    : `<p class="phone-empty">No contacts found.</p>`
                }
            </div>
        </section>
    `;
}

function phoneKeypadView() {
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

    return `
        <section class="phone-keypad-page">
            <h2>Keypad</h2>

            <div class="phone-dial-number">
                ${phoneEscape(phoneDialNumber)}
            </div>

            <div class="phone-keypad">
                ${keys.map(key => `
                    <button data-phone-digit="${key}">
                        ${key}
                    </button>
                `).join("")}
            </div>

            <div class="phone-keypad-actions">
                <button class="phone-delete"
                    data-phone-delete>⌫</button>

                <button class="phone-dial"
                    data-phone-dial
                    ${phoneDialNumber ? "" : "disabled"}>
                    ☎
                </button>

                <span></span>
            </div>
        </section>
    `;
}

function phoneContactDetails() {
    const contact = phoneSelectedContact;
    if (!contact) return "";

    return `
        <section class="phone-detail-page">
            <button class="phone-back" data-phone-back>‹ Back</button>

            ${phoneAvatar(contact, true)}

            <h2>${phoneEscape(contact.name)}</h2>
            <p>${phoneEscape(contact.number)}</p>

            <div class="phone-detail-actions">
                <button data-phone-call="${contact.id}">
                    <span>☎</span>
                    Call
                </button>

                <button data-phone-message="${contact.id}">
                    <span>▤</span>
                    Message
                </button>
            </div>

            <div class="phone-detail-card">
                <small>mobile</small>
                <strong>${phoneEscape(contact.number)}</strong>
            </div>
        </section>
    `;
}

function phoneCallScreen() {
    const contact = phoneActiveCall;
    if (!contact) return "";

    return `
        <section class="phone-call-screen">
            <div class="phone-call-top">mobile call</div>

            ${phoneAvatar(contact, true)}

            <h2>${phoneEscape(contact.name)}</h2>
            <p>${phoneEscape(contact.number)}</p>
            <span class="phone-call-status">Calling...</span>

            <div class="phone-call-actions">
                <button>◉<small>Mute</small></button>
                <button>▦<small>Keypad</small></button>
                <button>◖<small>Speaker</small></button>
            </div>

            <button class="phone-end-call"
                data-phone-end-call>☎</button>
        </section>
    `;
}

export function renderMobilePhone() {
    let content = "";

    if (phoneActiveCall) {
        content = phoneCallScreen();
    } else if (phoneSelectedContact) {
        content = phoneContactDetails();
    } else {
        switch (phoneActiveTab) {
            case "favorites":
                content = phoneFavorites();
                break;
            case "recents":
                content = phoneRecentsView();
                break;
            case "contacts":
                content = phoneContactsView();
                break;
            case "keypad":
                content = phoneKeypadView();
                break;
        }
    }

    return `
        <div class="mobile-phone">
            ${!phoneActiveCall && !phoneSelectedContact ? phoneHeader() : ""}
            <main class="phone-main">${content}</main>
            ${!phoneActiveCall && !phoneSelectedContact ? phoneTabs() : ""}
        </div>
    `;
}

export function handleMobilePhoneClick(event, refresh) {
    const target = event.target;

    const tab = target.closest("[data-phone-tab]");
    if (tab) {
        phoneActiveTab = tab.dataset.phoneTab;
        phoneSelectedContact = null;
        phoneSearch = "";
        refresh();
        return true;
    }

    const contactButton = target.closest("[data-phone-contact]");
    if (contactButton) {
        phoneSelectedContact = getPhoneContact(
            contactButton.dataset.phoneContact
        );
        refresh();
        return true;
    }

    const callButton = target.closest("[data-phone-call]");
    if (callButton) {
        const contact = getPhoneContact(callButton.dataset.phoneCall);

        if (contact) {
            phoneActiveCall = contact;
            phoneSelectedContact = null;
            phoneRecents.unshift({
                contactId: contact.id,
                type: "outgoing",
                date: "Today",
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
            });
        }

        refresh();
        return true;
    }

    if (target.closest("[data-phone-back]")) {
        phoneSelectedContact = null;
        refresh();
        return true;
    }

    if (target.closest("[data-phone-end-call]")) {
        phoneActiveCall = null;
        refresh();
        return true;
    }

    const digit = target.closest("[data-phone-digit]");
    if (digit) {
        if (phoneDialNumber.length < 16) {
            phoneDialNumber += digit.dataset.phoneDigit;
        }
        refresh();
        return true;
    }

    if (target.closest("[data-phone-delete]")) {
        phoneDialNumber = phoneDialNumber.slice(0, -1);
        refresh();
        return true;
    }

    if (target.closest("[data-phone-dial]")) {
        const matchingContact = phoneContacts.find(contact =>
            contact.number.replace(/\s/g, "") === phoneDialNumber.replace(/\s/g, "")
        );

        if (matchingContact) {
            phoneActiveCall = matchingContact;
        } else {
            phoneActiveCall = {
                name: phoneDialNumber,
                number: phoneDialNumber,
                initials: "☎",
                color: "#777"
            };
        }

        phoneDialNumber = "";
        refresh();
        return true;
    }

    if (target.closest("[data-phone-message]")) {
        // À relier à l'application Messages dans une prochaine étape.
        return true;
    }

    return false;
}

export function handleMobilePhoneInput(event) {
    if (event.target.matches("[data-phone-search]")) {
        phoneSearch = event.target.value;

        const main = event.target.closest(".mobile-phone")
            ?.querySelector(".phone-main");

        if (main) {
            const position = event.target.selectionStart;
            main.innerHTML = phoneContactsView();

            const input = main.querySelector("[data-phone-search]");
            input?.focus();
            input?.setSelectionRange(position, position);
        }
    }
}

export function resetMobilePhone() {
    phoneActiveTab = "favorites";
    phoneSearch = "";
    phoneSelectedContact = null;
    phoneActiveCall = null;
    phoneDialNumber = "";
    phoneRecents = [...phoneInitialRecents];
}
