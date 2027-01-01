
import { messageContacts } from "../../shared/contactsData.js";
import { conversations } from "../../apps/messages/messagesData.js";

let activeMessageConversation = null;
let messageSearchQuery = "";
let showMessageContactDetails = false;


// =========================================
// HELPERS
// =========================================

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getContact(contactId) {
    return messageContacts.find(contact => contact.id === contactId);
}

function getLastMessage(conversation) {
    return conversation.messages[conversation.messages.length - 1];
}

function formatMessageDate(date) {
    const today = new Date().toISOString().slice(0, 10);

    if (date === today) return "Today";

    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });
}

function renderAvatar(contact, size = "") {
    if (!contact) return "";

    const initials = contact.name.slice(0, 1).toUpperCase();

    return `
        <div class="mobile-message-avatar ${size}">
            <img
                src="${escapeHTML(contact.avatar)}"
                alt="${escapeHTML(contact.name)}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            >
            <span style="display:none">${initials}</span>
        </div>
    `;
}


// =========================================
// INBOX
// =========================================

function renderInbox() {
    const sortedConversations = [...conversations].sort((a, b) => {

        if (a.pinned !== b.pinned) {
            return a.pinned ? -1 : 1;
        }

        const lastA = getLastMessage(a);
        const lastB = getLastMessage(b);

        return `${lastB.date} ${lastB.time}`.localeCompare(
            `${lastA.date} ${lastA.time}`
        );
    });

    const filteredConversations = sortedConversations.filter(conversation => {
        const contact = getContact(conversation.contactId);
        const lastMessage = getLastMessage(conversation);

        const searchText = [
            contact?.name,
            lastMessage?.content
        ].join(" ").toLowerCase();

        return searchText.includes(messageSearchQuery.toLowerCase());
    });

    return `
        <section class="mobile-messages-screen">

            <header class="mobile-messages-topbar">
                <span class="mobile-messages-subtitle">HISAE'S IPHONE</span>

                <div class="mobile-messages-top-actions">
                    <button aria-label="Compose message">✎</button>
                </div>
            </header>

            <div class="mobile-messages-title">
                <h1>Messages</h1>
                <span>${conversations.length}</span>
            </div>

            <div class="mobile-message-search">
                <span>⌕</span>

                <input
                    type="search"
                    class="mobile-message-search-input"
                    placeholder="Search"
                    value="${escapeHTML(messageSearchQuery)}"
                >
            </div>

            <div class="mobile-conversation-list">

                ${filteredConversations.length
                    ? filteredConversations.map(conversation => {
                        const contact = getContact(conversation.contactId);
                        const lastMessage = getLastMessage(conversation);

                        if (!contact || !lastMessage) return "";

                        const preview = lastMessage.sender === "me"
                            ? `You: ${lastMessage.content}`
                            : lastMessage.content;

                        return `
                            <button
                                class="mobile-conversation-row"
                                data-message-conversation="${conversation.id}"
                            >

                                ${renderAvatar(contact)}

                                <div class="mobile-conversation-info">

                                    <div class="mobile-conversation-heading">
                                        <strong>${escapeHTML(contact.name)}</strong>
                                        <time>${formatMessageDate(lastMessage.date)}</time>
                                    </div>

                                    <div class="mobile-conversation-preview">
                                        <span>${escapeHTML(preview)}</span>

                                        <div class="mobile-conversation-indicators">
                                            ${conversation.pinned ? "<span>📌</span>" : ""}
                                            ${conversation.muted ? "<span>🔕</span>" : ""}
                                            <span class="mobile-message-chevron">›</span>
                                        </div>
                                    </div>

                                </div>

                            </button>
                        `;
                    }).join("")
                    : `<p class="mobile-messages-empty">No conversations found ♡</p>`
                }

            </div>

            <footer class="mobile-messages-footer">
                <span>♡</span>
                <span>Only little conversations.</span>
            </footer>

        </section>
    `;
}


// =========================================
// CONVERSATION
// =========================================

function renderConversation(conversation) {
    const contact = getContact(conversation.contactId);

    if (!contact) return "";

    let previousDate = "";

    const messagesHTML = conversation.messages.map(message => {
        const showDate = message.date !== previousDate;

        previousDate = message.date;

        return `
            ${showDate ? `
                <div class="mobile-message-date">
                    ${formatMessageDate(message.date)}
                </div>
            ` : ""}

            <div class="mobile-message-bubble-row ${message.sender === "me" ? "sent" : "received"}">

                <div class="mobile-message-bubble">
                    ${escapeHTML(message.content)}
                </div>

                <time>${escapeHTML(message.time)}</time>

            </div>
        `;
    }).join("");

    return `
        <section class="mobile-message-thread">

            <header class="mobile-thread-header">

                <button class="mobile-back-button" aria-label="Back">‹</button>

                <button
                    class="mobile-thread-contact"
                    data-message-contact-details
                >
                    ${renderAvatar(contact, "small")}

                    <div>
                        <strong>${escapeHTML(contact.name)}</strong>
                        <small>${escapeHTML(contact.status)}</small>
                    </div>
                </button>

                <button
                    class="mobile-thread-info"
                    data-message-contact-details
                    aria-label="Contact information"
                >ⓘ</button>

            </header>

            <div class="mobile-thread-profile">
                ${renderAvatar(contact, "large")}

                <h2>${escapeHTML(contact.name)}</h2>
                <p>${escapeHTML(contact.about)}</p>
            </div>

            <div class="mobile-message-history">
                ${messagesHTML}
            </div>

            <div class="mobile-message-composer">
                <button aria-label="Add attachment">＋</button>

                <div class="mobile-message-composer-field">
                    <span>iMessage</span>
                    <span>♡</span>
                </div>

                <button aria-label="Audio message">🎙</button>
            </div>

        </section>
    `;
}


// =========================================
// CONTACT DETAILS
// =========================================

function renderContactDetails(contact) {
    if (!contact) return "";

    const conversation = conversations.find(
        item => item.contactId === contact.id
    );

    const messageCount = conversation?.messages.length ?? 0;

    return `
        <section class="mobile-contact-details">

            <header class="mobile-contact-details-header">
                <button class="mobile-back-button" aria-label="Back">‹</button>
                <span>Contact</span>
                <span class="mobile-contact-header-spacer"></span>
            </header>

            <div class="mobile-contact-profile">
                ${renderAvatar(contact, "profile-large")}

                <h1>${escapeHTML(contact.name)}</h1>
                <p>${escapeHTML(contact.status)}</p>

                ${contact.about ? `
                    <span class="mobile-contact-about">
                        ${escapeHTML(contact.about)}
                    </span>
                ` : ""}
            </div>

            <div class="mobile-contact-actions">

                <button>
                    <span>✉</span>
                    <small>Message</small>
                </button>

                <button>
                    <span>☎</span>
                    <small>Call</small>
                </button>

                <button>
                    <span>⌕</span>
                    <small>Search</small>
                </button>

            </div>

            <div class="mobile-contact-section">

                <div class="mobile-contact-section-heading">
                    <strong>Conversation</strong>
                    <span>${messageCount} messages</span>
                </div>

                <div class="mobile-contact-info-row">
                    <span>Contact name</span>
                    <strong>${escapeHTML(contact.name)}</strong>
                </div>

                <div class="mobile-contact-info-row">
                    <span>Username</span>
                    <strong>@${escapeHTML(contact.username)}</strong>
                </div>

                <div class="mobile-contact-info-row">
                    <span>Relationship</span>
                    <strong>${escapeHTML(contact.status)}</strong>
                </div>

            </div>

            <div class="mobile-contact-section">

                <div class="mobile-contact-section-heading">
                    <strong>Shared media</strong>
                    <span>0 items</span>
                </div>

                <div class="mobile-contact-empty-media">
                    <span>♡</span>
                    <p>No photos or links shared yet.</p>
                </div>

            </div>

        </section>
    `;
}


// =========================================
// MAIN RENDER
// =========================================

export function renderMobileMessages() {

    if (!activeMessageConversation) {
        return renderInbox();
    }

    const conversation = conversations.find(
        item => item.id === activeMessageConversation
    );

    if (!conversation) {
        return renderInbox();
    }

    if (showMessageContactDetails) {
        return renderContactDetails(
            getContact(conversation.contactId)
        );
    }

    return renderConversation(conversation);
}


// =========================================
// CLICK INTERACTIONS
// =========================================

export function handleMobileMessagesClick(event, refresh) {

    // Open conversation
    const conversationButton = event.target.closest(
        "[data-message-conversation]"
    );

    if (conversationButton) {
        activeMessageConversation =
            conversationButton.dataset.messageConversation;

        showMessageContactDetails = false;

        refresh();
        return true;
    }

    // Open contact details
    if (event.target.closest("[data-message-contact-details]")) {
        showMessageContactDetails = true;

        refresh();
        return true;
    }

    // Back navigation
    if (event.target.closest(".mobile-back-button")) {

        if (showMessageContactDetails) {
            showMessageContactDetails = false;

        } else if (activeMessageConversation) {
            activeMessageConversation = null;
            messageSearchQuery = "";
        }

        refresh();
        return true;
    }

    return false;
}


// =========================================
// SEARCH
// =========================================

export function handleMobileMessagesInput(root, event) {

    if (!event.target.matches(".mobile-message-search-input")) {
        return;
    }

    const cursorPosition = event.target.selectionStart;

    messageSearchQuery = event.target.value;

    const searchArea = root.querySelector(
        ".mobile-conversation-list"
    );

    if (!searchArea) return;

    const temporary = document.createElement("div");

    temporary.innerHTML = renderInbox();

    const newList = temporary.querySelector(
        ".mobile-conversation-list"
    );

    if (newList) {
        searchArea.replaceWith(newList);
    }

    const newInput = root.querySelector(
        ".mobile-message-search-input"
    );

    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(
            cursorPosition,
            cursorPosition
        );
    }
}


// =========================================
// RESET
// =========================================

export function resetMobileMessages() {
    activeMessageConversation = null;
    messageSearchQuery = "";
    showMessageContactDetails = false;
}
