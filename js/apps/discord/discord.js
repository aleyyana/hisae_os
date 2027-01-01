
import {
    discordServers,
    discordMembers,
    discordMessages,
    discordReactions
} from "./discordData.js";


export function renderDiscord(container) {
    let activeServerId = "friends";
    let activeChannelId = "general";

    const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

    const getServer = () =>
        discordServers.find(server => server.id === activeServerId);

    const getChannel = () =>
        getServer()?.channels.find(channel => channel.id === activeChannelId);

    const getMember = (id) =>
        discordMembers.find(member => member.id === id) || {
            id,
            name: id,
            avatar: "",
            status: "offline",
            role: "member"
        };

    const getMessages = () =>
        discordMessages[`${activeServerId}:${activeChannelId}`] || [];

    const getInitial = (name = "?") =>
        escapeHTML(name.charAt(0).toUpperCase());

    const renderAvatar = (member, size = "") => {
        const name = escapeHTML(member.name);
        const initial = getInitial(member.name);

        return `
            <div class="discord-avatar ${size}">
                ${member.avatar ? `
                    <img
                        src="${escapeHTML(member.avatar)}"
                        alt="${name}"
                        onerror="this.remove()"
                    >
                ` : ""}
                <span>${initial}</span>
                <i class="discord-status-dot ${escapeHTML(member.status)}"></i>
            </div>
        `;
    };

    const formatDate = (date) => {
        const parsed = new Date(`${date}T12:00:00`);

        return parsed.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });
    };

    const renderServers = () => `
        <aside class="discord-server-rail">
            <button class="discord-home-button" title="Home">⌂</button>
            <div class="discord-rail-divider"></div>

            ${discordServers.map(server => `
                <button
                    class="discord-server-icon ${activeServerId === server.id ? "active" : ""}"
                    data-server="${server.id}"
                    title="${escapeHTML(server.name)}"
                >
                    <span>${escapeHTML(server.shortName)}</span>
                    <i></i>
                </button>
            `).join("")}

            <div class="discord-rail-bottom">
                <div class="discord-user-mini">
                    ${renderAvatar(getMember("offlinelove"))}
                </div>
                <span class="discord-user-mini-name">offlinelove</span>
            </div>
        </aside>
    `;

    const renderChannels = () => {
        const server = getServer();
        const textChannels = server.channels.filter(channel => channel.type === "text");
        const voiceChannels = server.channels.filter(channel => channel.type === "voice");

        return `
            <aside class="discord-channel-sidebar">
                <button class="discord-server-heading">
                    <div>
                        <span class="discord-server-eyebrow">WELCOME TO</span>
                        <h2>${escapeHTML(server.name)}</h2>
                    </div>
                    <span class="discord-heading-arrow">⌄</span>
                </button>

                <div class="discord-server-description">
                    ${escapeHTML(server.description)}
                </div>

                <div class="discord-channel-section">
                    <div class="discord-channel-section-title">
                        <span>TEXT CHANNELS</span>
                        <span>＋</span>
                    </div>

                    ${textChannels.map(channel => `
                        <button
                            class="discord-channel ${activeChannelId === channel.id ? "active" : ""}"
                            data-channel="${channel.id}"
                        >
                            <span class="discord-channel-hash">#</span>
                            <span>${escapeHTML(channel.name)}</span>
                        </button>
                    `).join("")}
                </div>

                ${voiceChannels.length ? `
                    <div class="discord-channel-section">
                        <div class="discord-channel-section-title">
                            <span>VOICE CHANNELS</span>
                        </div>

                        ${voiceChannels.map(channel => `
                            <button
                                class="discord-channel ${activeChannelId === channel.id ? "active" : ""}"
                                data-channel="${channel.id}"
                            >
                                <span class="discord-channel-hash">♬</span>
                                <span>${escapeHTML(channel.name)}</span>
                            </button>
                        `).join("")}
                    </div>
                ` : ""}

                <div class="discord-channel-user">
                    ${renderAvatar(getMember("offlinelove"))}
                    <div class="discord-channel-user-info">
                        <strong>offlinelove</strong>
                        <span>Online</span>
                    </div>
                    <span class="discord-user-settings">⚙</span>
                </div>
            </aside>
        `;
    };

    const renderMembers = () => {
        const serverMembers = activeServerId === "friends"
            ? ["offlinelove", "spicymoonlight", "lovewithus"]
            : activeServerId === "community"
                ? ["offlinelove", "spicymoonlight", "lovewithus", "member_205"]
                : ["offlinelove"];

        const members = serverMembers.map(getMember);
        const online = members.filter(member => member.status !== "offline");
        const offline = members.filter(member => member.status === "offline");

        const renderMemberGroup = (title, list) => list.length ? `
            <div class="discord-member-group">
                <div class="discord-member-heading">${title} — ${list.length}</div>

                ${list.map(member => `
                    <div class="discord-member">
                        ${renderAvatar(member)}
                        <span>${escapeHTML(member.name)}</span>
                        ${member.role === "owner" ? '<span class="discord-member-crown">✦</span>' : ""}
                    </div>
                `).join("")}
            </div>
        ` : "";

        return `
            <aside class="discord-members-sidebar">
                <div class="discord-members-title">MEMBERS</div>
                ${renderMemberGroup("ONLINE", online)}
                ${renderMemberGroup("OFFLINE", offline)}
            </aside>
        `;
    };

    const renderMessage = (message, previousMessage) => {
        const member = getMember(message.author);
        const isContinuation =
            previousMessage &&
            previousMessage.author === message.author &&
            previousMessage.date === message.date &&
            previousMessage.time === message.time;

        const reactions = discordReactions[message.id] || [];

        return `
            <article class="discord-message ${isContinuation ? "continuation" : ""}">
                ${!isContinuation ? `
                    <div class="discord-message-avatar">
                        ${renderAvatar(member)}
                    </div>
                ` : '<div class="discord-message-avatar-spacer"></div>'}

                <div class="discord-message-content">
                    ${!isContinuation ? `
                        <div class="discord-message-meta">
                            <strong>${escapeHTML(member.name)}</strong>
                            ${member.role === "owner" ? '<span class="discord-owner-tag">OWNER</span>' : ""}
                            <time>${escapeHTML(message.time)}</time>
                        </div>
                    ` : ""}

                    <p>${escapeHTML(message.content)}</p>

                    ${message.attachment ? `
                        <div class="discord-message-attachment">
                            <span>▧</span>
                            <div>
                                <strong>${escapeHTML(message.attachment.name)}</strong>
                                <small>${escapeHTML(message.attachment.description || "Attachment")}</small>
                            </div>
                        </div>
                    ` : ""}

                    ${reactions.length ? `
                        <div class="discord-reactions">
                            ${reactions.map(reaction => `
                                <span class="discord-reaction">${escapeHTML(reaction)}</span>
                            `).join("")}
                        </div>
                    ` : ""}
                </div>
            </article>
        `;
    };

    const renderMessages = () => {
        const channel = getChannel();
        const messages = getMessages();

        if (channel.type === "voice") {
            return `
                <div class="discord-voice-empty">
                    <div class="discord-voice-icon">♫</div>
                    <h2>${escapeHTML(channel.name)}</h2>
                    <p>This voice channel is currently inactive.</p>
                </div>
            `;
        }

        if (!messages.length) {
            return `
                <div class="discord-channel-empty">
                    <div class="discord-channel-empty-icon">#</div>
                    <h2>Welcome to #${escapeHTML(channel.name)}!</h2>
                    <p>This is the beginning of this channel.</p>
                </div>
            `;
        }

        let lastDate = "";

        return messages.map((message, index) => {
            const previousMessage = messages[index - 1];
            const showDate = message.date !== lastDate;

            lastDate = message.date;

            return `
                ${showDate ? `
                    <div class="discord-date-divider">
                        <span>${formatDate(message.date)}</span>
                    </div>
                ` : ""}

                ${renderMessage(message, previousMessage)}
            `;
        }).join("");
    };

    const renderChat = () => {
        const channel = getChannel();

        return `
            <main class="discord-chat">
                <header class="discord-chat-header">
                    <div class="discord-chat-heading">
                        <span class="discord-chat-hash">
                            ${channel.type === "voice" ? "♫" : "#"}
                        </span>
                        <strong>${escapeHTML(channel.name)}</strong>
                    </div>

                    <div class="discord-chat-header-actions">
                        <span title="Pinned messages">♧</span>
                        <span title="Notifications">♢</span>
                        <span title="Search">⌕</span>
                    </div>
                </header>

                <div class="discord-message-list">
                    ${renderMessages()}
                </div>

                <div class="discord-readonly-notice">
                    <span>♡</span>
                    You're viewing Hisae's archived conversations.
                </div>
            </main>
        `;
    };

    const render = () => {
        container.innerHTML = `
            <div class="discord-app">
                ${renderServers()}
                ${renderChannels()}
                ${renderChat()}
                ${renderMembers()}
            </div>
        `;
    };

    const handleClick = (event) => {
        const serverButton = event.target.closest("[data-server]");
        const channelButton = event.target.closest("[data-channel]");

        if (serverButton) {
            activeServerId = serverButton.dataset.server;
            activeChannelId = getServer().channels[0].id;
            render();
            return;
        }

        if (channelButton) {
            activeChannelId = channelButton.dataset.channel;
            render();
        }
    };

    container.addEventListener("click", handleClick);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
    };
}
