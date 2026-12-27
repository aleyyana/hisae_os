
import {
    discordServers,
    discordMembers,
    discordMessages,
    discordReactions
} from "../../apps/discord/discordData.js";

let activeDiscordServer = "friends";
let activeDiscordChannel = null;
let discordSearchQuery = "";
let discordDraftMessage = "";

function discordEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function discordGetServer() {
    return discordServers.find(server => server.id === activeDiscordServer);
}

function discordGetMember(memberId) {
    return discordMembers.find(member => member.id === memberId) || {
        id: memberId,
        name: memberId,
        avatar: "",
        status: "offline",
        role: "member"
    };
}

function discordGetMessages() {
    if (!activeDiscordChannel) return [];

    const key = `${activeDiscordServer}:${activeDiscordChannel}`;
    const messages = discordMessages[key] || [];

    if (!discordSearchQuery.trim()) return messages;

    const query = discordSearchQuery.toLowerCase();

    return messages.filter(message => {
        const member = discordGetMember(message.author);

        return [
            member.name,
            message.content,
            message.date
        ].join(" ").toLowerCase().includes(query);
    });
}

function discordFormatDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

function discordRenderServerRail() {
    return `
        <nav class="mobile-discord-server-rail">
            ${discordServers.map(server => `
                <button
                    class="mobile-discord-server-icon ${activeDiscordServer === server.id ? "active" : ""}"
                    data-discord-server="${server.id}"
                    title="${discordEscape(server.name)}"
                >
                    ${discordEscape(server.icon)}
                </button>
            `).join("")}

            <span class="mobile-discord-rail-divider"></span>
            <div class="mobile-discord-add-server">＋</div>
        </nav>
    `;
}

function discordRenderServerHome() {
    const server = discordGetServer();

    return `
        <section class="mobile-discord-screen">

            <header class="mobile-discord-topbar">
                <span class="mobile-discord-eyebrow">YOUR LITTLE COMMUNITIES</span>
                <span class="mobile-discord-top-decoration">✧</span>
            </header>

            <div class="mobile-discord-server-heading">
                <div class="mobile-discord-server-large-icon">
                    ${discordEscape(server.icon)}
                </div>

                <div>
                    <h1>${discordEscape(server.name)}</h1>
                    <p>${discordEscape(server.description)}</p>
                </div>
            </div>

            <div class="mobile-discord-members">
                <div class="mobile-discord-section-heading">
                    <span>MEMBERS</span>
                    <small>${discordMembers.length} people</small>
                </div>

                <div class="mobile-discord-member-list">
                    ${discordMembers.map(member => `
                        <div class="mobile-discord-member">
                            <div class="mobile-discord-avatar">
                                ${member.avatar
                                    ? `<img src="${discordEscape(member.avatar)}" alt="">`
                                    : discordEscape(member.name.charAt(0).toUpperCase())
                                }
                                <span class="mobile-discord-status ${member.status}"></span>
                            </div>
                            <span>${discordEscape(member.name)}</span>
                        </div>
                    `).join("")}
                </div>
            </div>

            <div class="mobile-discord-channel-section">
                <div class="mobile-discord-section-heading">
                    <span>CHANNELS</span>
                    <small>${server.channels.length} channels</small>
                </div>

                ${server.channels.map(channel => `
                    <button
                        class="mobile-discord-channel-row"
                        data-discord-channel="${channel.id}"
                    >
                        <span class="mobile-discord-channel-icon">
                            ${channel.type === "voice" ? "◖" : "#"}
                        </span>
                        <span>${discordEscape(channel.name)}</span>
                        <span class="mobile-discord-channel-arrow">›</span>
                    </button>
                `).join("")}
            </div>

            <footer class="mobile-discord-footer">
                a little place to belong ♡
            </footer>

        </section>
    `;
}

function discordRenderMessage(message, previousMessage) {
    const member = discordGetMember(message.author);
    const grouped = previousMessage && previousMessage.author === message.author
        && previousMessage.date === message.date;

    const reactions = discordReactions[message.id] || [];

    return `
        <article class="mobile-discord-message ${grouped ? "grouped" : ""}">

            ${!grouped ? `
                <div class="mobile-discord-message-avatar">
                    ${member.avatar
                        ? `<img src="${discordEscape(member.avatar)}" alt="">`
                        : discordEscape(member.name.charAt(0).toUpperCase())
                    }
                </div>
            ` : `<div class="mobile-discord-message-spacer"></div>`}

            <div class="mobile-discord-message-content">

                ${!grouped ? `
                    <div class="mobile-discord-message-author">
                        <strong>${discordEscape(member.name)}</strong>
                        <time>${discordEscape(message.time)}</time>
                    </div>
                ` : ""}

                <p>${discordEscape(message.content)}</p>

                ${reactions.length ? `
                    <div class="mobile-discord-reactions">
                        ${reactions.map(reaction => `
                            <span>${discordEscape(reaction)}</span>
                        `).join("")}
                    </div>
                ` : ""}

            </div>
        </article>
    `;
}

function discordRenderChannel() {
    const server = discordGetServer();
    const channel = server.channels.find(item => item.id === activeDiscordChannel);

    if (!channel) return discordRenderServerHome();

    if (channel.type === "voice") {
        return `
            <section class="mobile-discord-screen mobile-discord-voice">
                <header class="mobile-discord-channel-header">
                    <button data-discord-back aria-label="Back">‹</button>
                    <span>◖ ${discordEscape(channel.name)}</span>
                    <span></span>
                </header>

                <div class="mobile-discord-voice-content">
                    <span class="mobile-discord-voice-icon">♫</span>
                    <h2>Voice lounge</h2>
                    <p>Come hang out with everyone.</p>

                    <div class="mobile-discord-voice-members">
                        ${discordMembers.filter(member => member.status === "online").map(member => `
                            <div class="mobile-discord-voice-member">
                                <div class="mobile-discord-avatar">
                                    ${member.avatar
                                        ? `<img src="${discordEscape(member.avatar)}" alt="">`
                                        : discordEscape(member.name.charAt(0).toUpperCase())
                                    }
                                </div>
                                <span>${discordEscape(member.name)}</span>
                            </div>
                        `).join("")}
                    </div>

                    <button class="mobile-discord-voice-button" type="button">
                        Join voice
                    </button>
                    <small>Voice connection is a visual preview.</small>
                </div>
            </section>
        `;
    }

    const messages = discordGetMessages();

    return `
        <section class="mobile-discord-screen mobile-discord-chat">

            <header class="mobile-discord-channel-header">
                <button data-discord-back aria-label="Back">‹</button>
                <div>
                    <strong># ${discordEscape(channel.name)}</strong>
                    <small>${discordEscape(server.name)}</small>
                </div>
                <span class="mobile-discord-channel-menu">···</span>
            </header>

            <div class="mobile-discord-chat-intro">
                <div class="mobile-discord-hashtag">#</div>
                <h2>${discordEscape(channel.name)}</h2>
                <p>Welcome to the beginning of <strong>#${discordEscape(channel.name)}</strong>.</p>
                <small>This is the start of this channel.</small>
            </div>

            <div class="mobile-discord-search">
                <span>⌕</span>
                <input
                    type="search"
                    data-discord-search
                    placeholder="Search in channel"
                    value="${discordEscape(discordSearchQuery)}"
                >
            </div>

            <div class="mobile-discord-message-list">
                ${messages.length ? messages.map((message, index) => {
                    const previous = messages[index - 1];

                    const showDate = !previous || previous.date !== message.date;

                    return `
                        ${showDate ? `
                            <div class="mobile-discord-date-divider">
                                <span>${discordFormatDate(message.date)}</span>
                            </div>
                        ` : ""}

                        ${discordRenderMessage(message, previous)}
                    `;
                }).join("") : `
                    <div class="mobile-discord-no-messages">
                        No messages found ♡
                    </div>
                `}
            </div>

            <form class="mobile-discord-composer" data-discord-form>
                <button type="button" class="mobile-discord-attach" aria-label="Attachment">＋</button>
                <input
                    type="text"
                    data-discord-message-input
                    placeholder="Message #${discordEscape(channel.name)}"
                    value="${discordEscape(discordDraftMessage)}"
                    autocomplete="off"
                >
                <button type="submit" class="mobile-discord-send" aria-label="Send message">➤</button>
            </form>

        </section>
    `;
}

export function renderMobileDiscord() {
    if (activeDiscordChannel) {
        return `
            <div class="mobile-discord-layout">
                ${discordRenderServerRail()}
                ${discordRenderChannel()}
            </div>
        `;
    }

    return `
        <div class="mobile-discord-layout">
            ${discordRenderServerRail()}
            ${discordRenderServerHome()}
        </div>
    `;
}

export function handleMobileDiscordClick(event, refresh) {
    const serverButton = event.target.closest("[data-discord-server]");

    if (serverButton) {
        activeDiscordServer = serverButton.dataset.discordServer;
        activeDiscordChannel = null;
        discordSearchQuery = "";
        discordDraftMessage = "";
        refresh();
        return true;
    }

    const channelButton = event.target.closest("[data-discord-channel]");

    if (channelButton) {
        activeDiscordChannel = channelButton.dataset.discordChannel;
        discordSearchQuery = "";
        discordDraftMessage = "";
        refresh();
        return true;
    }

    if (event.target.closest("[data-discord-back]")) {
        activeDiscordChannel = null;
        discordSearchQuery = "";
        discordDraftMessage = "";
        refresh();
        return true;
    }

    return false;
}

export function handleMobileDiscordInput(event, root) {
    if (event.target.matches("[data-discord-search]")) {
        const cursorPosition = event.target.selectionStart;
        discordSearchQuery = event.target.value;

        const oldList = root.querySelector(".mobile-discord-message-list");
        if (!oldList) return;

        const temporary = document.createElement("div");
        temporary.innerHTML = renderMobileDiscord();

        const newList = temporary.querySelector(".mobile-discord-message-list");

        if (newList) oldList.replaceWith(newList);

        const newInput = root.querySelector("[data-discord-search]");

        if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(cursorPosition, cursorPosition);
        }

        return;
    }

    if (event.target.matches("[data-discord-message-input]")) {
        discordDraftMessage = event.target.value;
    }
}

export function handleMobileDiscordSubmit(event, refresh) {
    const form = event.target.closest("[data-discord-form]");
    if (!form) return false;

    event.preventDefault();

    const input = form.querySelector("[data-discord-message-input]");
    const content = input?.value.trim();

    if (!content || !activeDiscordChannel) return true;

    const key = `${activeDiscordServer}:${activeDiscordChannel}`;

    if (!discordMessages[key]) {
        discordMessages[key] = [];
    }

    discordMessages[key].push({
        id: `mobile-${Date.now()}`,
        author: "hisae",
        date: new Date().toISOString().slice(0, 10),
        time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }),
        content
    });

    discordDraftMessage = "";
    discordSearchQuery = "";
    refresh();

    const list = document.querySelector(".mobile-discord-message-list");

    if (list) {
        list.scrollTop = list.scrollHeight;
    }

    return true;
}

export function resetMobileDiscord() {
    activeDiscordServer = "friends";
    activeDiscordChannel = null;
    discordSearchQuery = "";
    discordDraftMessage = "";
}
