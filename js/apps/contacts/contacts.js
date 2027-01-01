
import { contacts } from "../../shared/contactsData.js";

let selectedContactId = contacts[0]?.id || null;
let searchQuery = "";
let activeFilter = "All Contacts";

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getFilteredContacts() {
    return contacts.filter(contact => {
        const matchesSearch = [
            contact.name,
            contact.username,
            contact.number,
            contact.status
        ].join(" ").toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilter =
            activeFilter === "All Contacts" ||
            (activeFilter === "Favorites" && contact.favorite) ||
            (activeFilter === "Family" &&
                ["Family", "father"].includes(contact.status)) ||
            (activeFilter === "Friends" &&
                ["Best friend", "Friends"].includes(contact.status)) ||
            (activeFilter === "Work" &&
                ["Manager", "Work"].includes(contact.status));

        return matchesSearch && matchesFilter;
    });
}

function renderAvatar(contact, large = false) {
    if (contact.avatar) {
        return `
            <div class="desktop-contact-avatar ${large ? "large" : ""}">
                <img
                    src="${escapeHTML(contact.avatar)}"
                    alt="${escapeHTML(contact.name)}"
                >
            </div>
        `;
    }

    return `
        <div class="desktop-contact-avatar ${large ? "large" : ""}"
             style="--avatar-color:${escapeHTML(contact.color || "#9b7185")}">
            ${escapeHTML(contact.initials || contact.name[0])}
        </div>
    `;
}

function renderSidebar() {
    const filters = [
        ["All Contacts", "♙"],
        ["Favorites", "☆"],
        ["Friends", "♡"],
        ["Family", "⌂"],
        ["Work", "▤"]
    ];

    return `
        <aside class="contacts-sidebar">
            <div class="contacts-sidebar-heading">
                <span>CONTACTS</span>
            </div>

            <nav>
                ${filters.map(([name, icon]) => `
                    <button
                        class="contacts-filter ${activeFilter === name ? "active" : ""}"
                        data-contact-filter="${name}">
                        <span>${icon}</span>
                        ${name}
                    </button>
                `).join("")}
            </nav>

            <div class="contacts-sidebar-footer">
                ${contacts.length} contacts
            </div>
        </aside>
    `;
}

function renderContactList() {
    const filtered = getFilteredContacts();

    return `
        <section class="contacts-list-panel">
            <header class="contacts-list-header">
                <h2>${escapeHTML(activeFilter)}</h2>
                <span>${filtered.length}</span>
            </header>

            <div class="contacts-search">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search contacts"
                    value="${escapeHTML(searchQuery)}"
                    data-contacts-search
                >
            </div>

            <div class="contacts-list">
                ${filtered.length ? filtered.map(contact => `
                    <button
                        class="desktop-contact-row ${selectedContactId === contact.id ? "selected" : ""}"
                        data-contact-id="${contact.id}">

                        ${renderAvatar(contact)}

                        <span class="desktop-contact-row-info">
                            <strong>${escapeHTML(contact.name)}</strong>
                            <small>${escapeHTML(contact.status || contact.number || "Contact")}</small>
                        </span>

                        ${contact.favorite ? "<span>☆</span>" : ""}
                    </button>
                `).join("") : `
                    <p class="contacts-empty">No contacts found ♡</p>
                `}
            </div>
        </section>
    `;
}

function renderContactDetails() {
    const contact = contacts.find(item => item.id === selectedContactId);

    if (!contact) {
        return `
            <section class="contacts-detail-panel contacts-no-selection">
                <span>♡</span>
                <h2>Select a contact</h2>
                <p>Choose someone from your contact list.</p>
            </section>
        `;
    }

    return `
        <section class="contacts-detail-panel">
            <div class="contacts-profile">
                ${renderAvatar(contact, true)}

                <h1>${escapeHTML(contact.name)}</h1>

                ${contact.username ? `
                    <p>@${escapeHTML(contact.username)}</p>
                ` : ""}

                <span class="contacts-profile-status">
                    ${escapeHTML(contact.status || "Contact")}
                </span>
            </div>

            <div class="contacts-detail-actions">
                <button data-contact-action="message">✉
                    <small>Message</small>
                </button>

                <button data-contact-action="call">☎
                    <small>Call</small>
                </button>
            </div>

            <div class="contacts-information">
                <h3>Contact Information</h3>

                ${contact.number ? `
                    <div class="contacts-info-row">
                        <span>Phone</span>
                        <strong>${escapeHTML(contact.number)}</strong>
                    </div>
                ` : ""}

                ${contact.username ? `
                    <div class="contacts-info-row">
                        <span>Username</span>
                        <strong>@${escapeHTML(contact.username)}</strong>
                    </div>
                ` : ""}

                ${contact.about ? `
                    <div class="contacts-about">
                        <span>About</span>
                        <p>${escapeHTML(contact.about)}</p>
                    </div>
                ` : ""}
            </div>
        </section>
    `;
}

export function renderContacts() {
    return `
        <div class="desktop-contacts">
            ${renderSidebar()}
            ${renderContactList()}
            ${renderContactDetails()}
        </div>
    `;
}

export function handleContactsClick(event, refresh) {
    const filter = event.target.closest("[data-contact-filter]");

    if (filter) {
        activeFilter = filter.dataset.contactFilter;
        selectedContactId = getFilteredContacts()[0]?.id || null;
        refresh();
        return true;
    }

    const contactButton = event.target.closest("[data-contact-id]");

    if (contactButton) {
        selectedContactId = contactButton.dataset.contactId;
        refresh();
        return true;
    }

    return false;
}

export function handleContactsInput(event, refresh) {
    if (!event.target.matches("[data-contacts-search]")) return;

    searchQuery = event.target.value;
    const cursor = event.target.selectionStart;

    const root = event.target.closest(".desktop-contacts");
    if (!root) return;

    root.innerHTML = renderContacts();

    const input = root.querySelector("[data-contacts-search]");
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
}

export function resetContacts() {
    selectedContactId = contacts[0]?.id || null;
    searchQuery = "";
    activeFilter = "All Contacts";
}
