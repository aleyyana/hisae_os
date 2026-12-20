
import { messageContacts, conversations } from "./messagesData.js";


export function renderMessages(container) {
    let activeConversationId = conversations[0]?.id ?? null;
    let searchQuery = "";

    const escapeHTML = (value = "") => {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    };

    const getContact = (contactId) => {
        return messageContacts.find(contact => contact.id === contactId);
    };

    const getLastMessage = (conversation) => {
        return conversation.messages[conversation.messages.length - 1];
    };

    const formatDate = (dateString) => {
        const date = new Date(`${dateString}T12:00:00`);
        const today = new Date();

        if (date.toDateString() === today.toDateString()) {
            return "Today";
        }

        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });
    };

    const formatMessageDate = (dateString) => {
        const date = new Date(`${dateString}T12:00:00`);

        return date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });
    };

    const getFilteredConversations = () => {
        return conversations
            .filter(conversation => {
                const contact = getContact(conversation.contactId);
                const lastMessage = getLastMessage(conversation);
                const query = searchQuery.toLowerCase();

                return (
                    contact?.name.toLowerCase().includes(query) ||
                    conversation.messages.some(message =>
                        message.content.toLowerCase().includes(query)
                    ) ||
                    lastMessage?.content.toLowerCase().includes(query)
                );
            })
            .sort((a, b) => {
                if (a.pinned !== b.pinned) {
                    return a.pinned ? -1 : 1;
                }

                const dateA = getLastMessage(a);
                const dateB = getLastMessage(b);

                const timestampA = new Date(
                    `${dateA.date}T${dateA.time}`
                );

                const timestampB = new Date(
                    `${dateB.date}T${dateB.time}`
                );

                return timestampB - timestampA;
            });
    };

    function renderSidebar(filteredConversations) {
        return `
            <aside class="messages-sidebar">
                <div class="messages-sidebar-header">
                    <div>
                        <span class="messages-eyebrow">YOUR INBOX</span>
                        <h2>Messages</h2>
                    </div>
                    <span class="messages-header-decoration">♡</span>
                </div>

                <div class="messages-search">
                    <span>⌕</span>
                    <input
                        class="messages-search-input"
                        type="search"
                        placeholder="Search conversations..."
                        value="${escapeHTML(searchQuery)}"
                        aria-label="Search conversations"
                    >
                </div>

                <div class="messages-section-label">CONVERSATIONS</div>

                <div class="messages-conversation-list">
                    ${filteredConversations.length
                        ? filteredConversations.map(conversation => {
                            const contact = getContact(conversation.contactId);
                            const lastMessage = getLastMessage(conversation);

                            if (!contact) return "";

                            return `
                                <button
                                    class="messages-contact ${activeConversationId === conversation.id ? "active" : ""}"
                                    data-conversation-id="${conversation.id}"
                                >
                                    <div class="messages-avatar">
                                        ${contact.avatar
                                            ? `<img src="${escapeHTML(contact.avatar)}" alt="" onerror="this.style.display='none'">`
                                            : `<span>${escapeHTML(contact.name.charAt(0))}</span>`
                                        }
                                    </div>

                                    <div class="messages-contact-info">
                                        <div class="messages-contact-top">
                                            <span class="messages-contact-name">
                                                ${escapeHTML(contact.name)}
                                            </span>
                                            <span class="messages-contact-date">
                                                ${formatDate(lastMessage.date)}
                                            </span>
                                        </div>

                                        <div class="messages-contact-preview">
                                            ${lastMessage.sender === "me" ? "You: " : ""}
                                            ${escapeHTML(lastMessage.content)}
                                        </div>
                                    </div>

                                    ${conversation.pinned
                                        ? '<span class="messages-contact-pin">⌑</span>'
                                        : ""}
                                </button>
                            `;
                        }).join("")
                        : `
                            <div class="messages-no-results">
                                <span>♡</span>
                                <p>No conversations found.</p>
                            </div>
                        `
                    }
                </div>

                <div class="messages-sidebar-footer">
                    <span>♡</span>
                    <span>Little conversations, little memories.</span>
                </div>
            </aside>
        `;
    }

    function renderConversation() {
        const conversation = conversations.find(
            item => item.id === activeConversationId
        );

        if (!conversation) {
            return `
                <section class="messages-empty">
                    <span>✧</span>
                    <h3>Your conversations</h3>
                    <p>Select a conversation to read your messages.</p>
                </section>
            `;
        }

        const contact = getContact(conversation.contactId);

        if (!contact) return "";

        let previousDate = null;

        const messagesHTML = conversation.messages.map(message => {
            const showDate = previousDate !== message.date;
            previousDate = message.date;

            const isSent = message.sender === "me";

            return `
                ${showDate ? `
                    <div class="messages-date-divider">
                        <span>${formatMessageDate(message.date)}</span>
                    </div>
                ` : ""}

                <div class="messages-message-row ${isSent ? "sent" : "received"}">
                    ${!isSent ? `
                        <div class="messages-mini-avatar">
                            ${contact.avatar
                                ? `<img src="${escapeHTML(contact.avatar)}" alt="">`
                                : `<span>${escapeHTML(contact.name.charAt(0))}</span>`
                            }
                        </div>
                    ` : ""}

                    <div class="messages-message-content">
                        <div class="messages-bubble">
                            ${escapeHTML(message.content)}
                        </div>

                        <span class="messages-message-time">
                            ${escapeHTML(message.time)}
                        </span>
                    </div>
                </div>
            `;
        }).join("");

        return `
            <section class="messages-chat">
                <header class="messages-chat-header">
                    <div class="messages-chat-contact">
                        <div class="messages-avatar header-avatar">
                            ${contact.avatar
                                ? `<img src="${escapeHTML(contact.avatar)}" alt="">`
                                : `<span>${escapeHTML(contact.name.charAt(0))}</span>`
                            }
                        </div>

                        <div>
                            <h3>${escapeHTML(contact.name)}</h3>
                            <span>${escapeHTML(contact.status)}</span>
                        </div>
                    </div>

                    <div class="messages-chat-decoration">♡</div>
                </header>

                <div class="messages-chat-body">
                    ${messagesHTML}
                </div>

                <div class="messages-readonly-footer">
                    <span>♡</span>
                    <span>Conversation archive · Read only</span>
                </div>
            </section>
        `;
    }

    function render() {
        const filteredConversations = getFilteredConversations();

        if (!filteredConversations.some(
            conversation => conversation.id === activeConversationId
        )) {
            activeConversationId = filteredConversations[0]?.id ?? null;
        }

        container.innerHTML = `
            <div class="messages-app">
                ${renderSidebar(filteredConversations)}
                ${renderConversation()}
            </div>
        `;
    }

    function handleClick(event) {
        const contactButton = event.target.closest("[data-conversation-id]");

        if (!contactButton) return;

        activeConversationId = contactButton.dataset.conversationId;
        render();
    }

    function handleSearch(event) {
        if (!event.target.matches(".messages-search-input")) return;

        const cursorPosition = event.target.selectionStart;
        searchQuery = event.target.value;

        render();

        const newInput = container.querySelector(".messages-search-input");

        if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(cursorPosition, cursorPosition);
        }
    }

    container.addEventListener("click", handleClick);
    container.addEventListener("input", handleSearch);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("input", handleSearch);
    };
}
