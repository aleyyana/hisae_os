
const MOBILE_APPS = [
    { id: "messages", name: "Messages", icon: "💬", color: "#e9c6d6" },
    { id: "instagram", name: "Instagram", icon: "📸", color: "#e8c5c9" },
    { id: "camera", name: "Camera", icon: "📷", color: "#e6d9d2" },
    { id: "photos", name: "Photos", icon: "🌷", color: "#f0d7df" },
    { id: "tiktok", name: "TikTok", icon: "♪", color: "#d9d2e8" },
    { id: "pinterest", name: "Pinterest", icon: "📌", color: "#e8c3c5" },
    { id: "discord", name: "Discord", icon: "🎮", color: "#d6d3e9" },
    { id: "youtube", name: "YouTube", icon: "▶", color: "#edc9c9" },
    { id: "calendar", name: "Calendar", icon: "📅", color: "#eee0d5" },
    { id: "notes", name: "Notes", icon: "📝", color: "#eee4c9" },
    { id: "music", name: "Music", icon: "🎧", color: "#ded0e9" },
    { id: "safari", name: "Safari", icon: "🧭", color: "#d2e1eb" },
];

import {
    messageContacts,
    conversations
} from "../apps/messages/messagesData.js";

import {
    instagramProfile,
    instagramStories,
    instagramPosts,
    instagramHighlights,
} from "./apps/instagramData.js";

let mobileUnlocked = false;
let activeMobileApp = null;
let mobileClockInterval = null;
let activeMessageConversation = null;
let messageSearchQuery = "";
let mobileDarkMode = false;
let showMessageContactDetails = false;
let activeInstagramCommentsPost = null;
let instagramCurrentView = "feed";
let instagramSelectedPost = null;

function mobileGetTime() {
    return new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function mobileGetDate() {
    return new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });
}

function mobileRenderLockScreen() {
    return `
        <section class="mobile-lock-screen">

            <div class="mobile-lock-top">
                <span>● Hisae's iPhone</span>
                <span>◉ ◉ ▰</span>
            </div>

            <div class="mobile-lock-content">

                <p class="mobile-lock-date">
                    ${mobileGetDate()}
                </p>

                <h1 class="mobile-lock-clock" data-mobile-clock>
                    ${mobileGetTime()}
                </h1>

                <p class="mobile-lock-caption">
                    a little moment for yourself ♡
                </p>

                <div class="mobile-lock-weather">
                    <span class="weather-icon">☀</span>
                    <div>
                        <strong>18°</strong>
                        <small>Tokyo · Clear sky</small>
                    </div>
                </div>

            </div>

            <div class="mobile-notifications">

                <p class="mobile-notification-heading">
                    NOTIFICATIONS
                </p>

                <article class="mobile-notification">
                    <div class="notification-icon instagram-icon">◎</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Instagram</strong>
                            <small>now</small>
                        </div>
                        <p><b>yuna.jpg</b> liked your story.</p>
                    </div>
                </article>

                <article class="mobile-notification">
                    <div class="notification-icon message-icon">♡</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Messages</strong>
                            <small>5 min ago</small>
                        </div>
                        <p><b>Yuna</b> — are we still meeting tomorrow? ♡</p>
                    </div>
                </article>

                <article class="mobile-notification">
                    <div class="notification-icon calendar-icon">31</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Calendar</strong>
                            <small>20 min ago</small>
                        </div>
                        <p>Content planning · Tomorrow at 10:00</p>
                    </div>
                </article>

            </div>

            <div class="mobile-lock-bottom">

                <button class="mobile-lock-shortcut"
                    aria-label="Flashlight">⌁</button>

                <button class="mobile-unlock-button"
                    aria-label="Swipe up to unlock">
                    <span class="mobile-unlock-arrow">⌃</span>
                    <span>Swipe up to unlock</span>
                </button>

                <button class="mobile-lock-shortcut"
                    aria-label="Camera">◎</button>

            </div>

        </section>
    `;
}

function mobileRenderAppIcon(app) {
    return `
        <button class="mobile-app-icon" data-mobile-app="${app.id}">
            <span class="mobile-app-picture" style="--app-color: ${app.color}">
                ${app.icon}
            </span>
            <span class="mobile-app-name">${app.name}</span>
        </button>
    `;
}

function mobileRenderHomeScreen() {
    return `
        <section class="mobile-home-screen">
            <header class="mobile-status-bar">
                <span>${mobileGetTime()}</span>
                <div class="mobile-status-actions">
                <button
                    class="mobile-theme-toggle"
                    data-mobile-theme-toggle
                    aria-label="Toggle dark mode"
                >
                ${mobileDarkMode ? "☀" : "☾"}
                </button>
                <span>● ◉ ▰</span>
            </header>

            <div class="mobile-welcome">
                <p>THURSDAY, YOUR LITTLE WORLD</p>
                <h1>Bonjour, Hisae <span>♡</span></h1>
            </div>

            <div class="mobile-widget-grid">
                <div class="mobile-widget mobile-calendar-widget">
                    <span class="mobile-widget-label">UP NEXT</span>
                    <strong>Content day</strong>
                    <p>Film, edit & create something lovely.</p>
                    <span class="mobile-widget-decoration">✳</span>
                </div>

                <div class="mobile-widget mobile-photo-widget">
                    <div class="mobile-photo-placeholder">♡</div>
                    <span>little memories</span>
                </div>
            </div>

            <div class="mobile-app-grid">
                ${MOBILE_APPS.map(mobileRenderAppIcon).join("")}
            </div>

            <div class="mobile-dock">
                ${["phone", "messages", "safari", "music"].map(id => {
                    const app = MOBILE_APPS.find(item => item.id === id) || {
                        id, name: id, icon: id === "phone" ? "☎" : "✦",
                        color: "#ead6df"
                    };
                    return mobileRenderAppIcon(app);
                }).join("")}
            </div>
        </section>
    `;
}


function mobileEscapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function mobileGetContact(contactId) {
    return messageContacts.find(contact => contact.id === contactId);
}

function mobileGetLastMessage(conversation) {
    return conversation.messages[conversation.messages.length - 1];
}

function mobileFormatMessageDate(date) {
    const today = new Date().toISOString().slice(0, 10);

    if (date === today) return "Today";

    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });
}

function mobileRenderAvatar(contact, size = "") {
    if (!contact) return "";

    const initials = contact.name.slice(0, 1).toUpperCase();

    return `
        <div class="mobile-message-avatar ${size}">
            <img
                src="${mobileEscapeHTML(contact.avatar)}"
                alt="${mobileEscapeHTML(contact.name)}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            >
            <span style="display:none">${initials}</span>
        </div>
    `;
}

function mobileRenderMessagesInbox() {
    const sortedConversations = [...conversations].sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

        const lastA = mobileGetLastMessage(a);
        const lastB = mobileGetLastMessage(b);

        return `${lastB.date} ${lastB.time}`.localeCompare(
            `${lastA.date} ${lastA.time}`
        );
    });

    const filteredConversations = sortedConversations.filter(conversation => {
        const contact = mobileGetContact(conversation.contactId);
        const lastMessage = mobileGetLastMessage(conversation);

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
                    value="${mobileEscapeHTML(messageSearchQuery)}"
                >
            </div>

            <div class="mobile-conversation-list">

                ${filteredConversations.length
                    ? filteredConversations.map(conversation => {
                        const contact = mobileGetContact(conversation.contactId);
                        const lastMessage = mobileGetLastMessage(conversation);

                        if (!contact || !lastMessage) return "";

                        const preview = lastMessage.sender === "me"
                            ? `You: ${lastMessage.content}`
                            : lastMessage.content;

                        return `
                            <button
                                class="mobile-conversation-row"
                                data-message-conversation="${conversation.id}"
                            >
                                ${mobileRenderAvatar(contact)}

                                <div class="mobile-conversation-info">
                                    <div class="mobile-conversation-heading">
                                        <strong>${mobileEscapeHTML(contact.name)}</strong>
                                        <time>${mobileFormatMessageDate(lastMessage.date)}</time>
                                    </div>

                                    <div class="mobile-conversation-preview">
                                        <span>${mobileEscapeHTML(preview)}</span>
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

function mobileRenderMessageConversation(conversation) {
    const contact = mobileGetContact(conversation.contactId);

    if (!contact) return "";

    let previousDate = "";

    const messagesHTML = conversation.messages.map(message => {
        const showDate = message.date !== previousDate;
        previousDate = message.date;

        return `
            ${showDate ? `
                <div class="mobile-message-date">
                    ${mobileFormatMessageDate(message.date)}
                </div>
            ` : ""}

            <div class="mobile-message-bubble-row ${message.sender === "me" ? "sent" : "received"}">
                <div class="mobile-message-bubble">
                    ${mobileEscapeHTML(message.content)}
                </div>
                <time>${mobileEscapeHTML(message.time)}</time>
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
    ${mobileRenderAvatar(contact, "small")}
    <div>
        <strong>${mobileEscapeHTML(contact.name)}</strong>
        <small>${mobileEscapeHTML(contact.status)}</small>
    </div>
</button>

                <button class="mobile-thread-info" aria-label="Contact information">ⓘ</button>
            </header>

            <div class="mobile-thread-profile">
                ${mobileRenderAvatar(contact, "large")}
                <h2>${mobileEscapeHTML(contact.name)}</h2>
                <p>${mobileEscapeHTML(contact.about)}</p>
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


function mobileRenderContactDetails(contact) {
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
                ${mobileRenderAvatar(contact, "profile-large")}

                <h1>${mobileEscapeHTML(contact.name)}</h1>
                <p>${mobileEscapeHTML(contact.status)}</p>
                ${contact.about ? `
                    <span class="mobile-contact-about">
                        ${mobileEscapeHTML(contact.about)}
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
                    <strong>${mobileEscapeHTML(contact.name)}</strong>
                </div>

                <div class="mobile-contact-info-row">
                    <span>Username</span>
                    <strong>@${mobileEscapeHTML(contact.username)}</strong>
                </div>

                <div class="mobile-contact-info-row">
                    <span>Relationship</span>
                    <strong>${mobileEscapeHTML(contact.status)}</strong>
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



function mobileRenderMessagesApp() {
    if (activeMessageConversation) {
        const conversation = conversations.find(
            item => item.id === activeMessageConversation
        );

        if (!conversation) return mobileRenderMessagesInbox();

        if (showMessageContactDetails) {
            const contact = mobileGetContact(conversation.contactId);
            return mobileRenderContactDetails(contact);
        }

        return mobileRenderMessageConversation(conversation);
    }

    return mobileRenderMessagesInbox();
}

function instagramFormatCount(value) {
    return new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(value);
}

function instagramRenderAvatar(src, username, extraClass = "") {
    return `
        <div class="instagram-avatar ${extraClass}">
            <img src="${mobileEscapeHTML(src)}"
                 alt="${mobileEscapeHTML(username)}"
                 onerror="this.style.display='none'; this.parentElement.classList.add('avatar-fallback')">
            <span>${mobileEscapeHTML(username?.[0]?.toUpperCase() || "?")}</span>
        </div>
    `;
}

function instagramRenderStories() {
    return `
        <div class="instagram-stories">
            ${instagramStories.map(story => `
                <button class="instagram-story"
                    data-instagram-story="${story.id}">
                    <div class="instagram-story-ring ${story.viewed ? "viewed" : ""}">
                        <img src="${mobileEscapeHTML(story.image)}"
                             alt="${mobileEscapeHTML(story.username)}">
                        ${story.isOwn ? `<span class="instagram-story-add">+</span>` : ""}
                    </div>
                    <span>${mobileEscapeHTML(story.username)}</span>
                </button>
            `).join("")}
        </div>
    `;
}

function instagramRenderPost(post) {
    const commentsOpen = activeInstagramCommentsPost === post.id;

    return `
        <article class="instagram-post">
            <header class="instagram-post-header">
                <div class="instagram-post-user">
                    ${instagramRenderAvatar(post.avatar, post.username)}
                    <div>
                        <strong>${mobileEscapeHTML(post.username)}</strong>
                        <small>${mobileEscapeHTML(post.location || "")}</small>
                    </div>
                </div>
                <button class="instagram-more-button" aria-label="More options">•••</button>
            </header>

            <div class="instagram-post-image">
                <img src="${mobileEscapeHTML(post.image)}"
                     alt="Instagram post by ${mobileEscapeHTML(post.username)}">
            </div>

            <div class="instagram-post-actions">
                <div class="instagram-action-left">
                    <button class="instagram-action ${post.liked ? "is-liked" : ""}"
                        data-instagram-like="${post.id}"
                        aria-label="Like">
                        ${post.liked ? "♥" : "♡"}
                    </button>
                    <button class="instagram-action"
                        data-instagram-comments="${post.id}"
                        aria-label="Comments">○</button>
                    <button class="instagram-action" aria-label="Share">➤</button>
                </div>

                <button class="instagram-action instagram-save ${post.saved ? "is-saved" : ""}"
                    data-instagram-save="${post.id}"
                    aria-label="Save">
                    ${post.saved ? "▣" : "♧"}
                </button>
            </div>

            <div class="instagram-post-content">
                <strong>${instagramFormatCount(post.likes)} likes</strong>
                <p>
                    <b>${mobileEscapeHTML(post.username)}</b>
                    ${mobileEscapeHTML(post.caption)}
                </p>

                ${post.comments.length ? `
                    <button class="instagram-view-comments"
                        data-instagram-comments="${post.id}">
                        View all ${post.comments.length} comments
                    </button>
                ` : ""}

                ${commentsOpen ? `
                    <div class="instagram-comments">
                        ${post.comments.map(comment => `
                            <p>
                                <b>${mobileEscapeHTML(comment.username)}</b>
                                ${mobileEscapeHTML(comment.text)}
                            </p>
                        `).join("")}
                    </div>
                ` : ""}

                <small class="instagram-post-date">
                    ${mobileEscapeHTML(post.date)}
                </small>
            </div>
        </article>
    `;
}

function mobileRenderInstagram() {
    if (instagramCurrentView === "profile") {
        return instagramRenderProfile();
    }

    if (instagramCurrentView === "post") {
        const post = instagramPosts.find(
            item => item.id === instagramSelectedPost
        );

        return instagramRenderProfilePost(post);
    }

    return `
        <section class="mobile-app-screen instagram-screen">
            <header class="instagram-header">
                <span class="instagram-logo">Instagram</span>
                <div>
                    <button aria-label="Notifications">♡</button>
                    <button aria-label="Messages">➤</button>
                </div>
            </header>

            ${instagramRenderStories()}

            <div class="instagram-feed">
                ${instagramPosts.map(instagramRenderPost).join("")}
            </div>

            <nav class="instagram-bottom-nav">
                <button data-instagram-feed class="active" aria-label="Home">⌂</button>
                <button aria-label="Search">⌕</button>
                <button aria-label="Create">⊕</button>
                <button aria-label="Reels">▣</button>
                <button data-instagram-profile aria-label="Profile">
                    ${instagramRenderAvatar(
                        instagramProfile.avatar,
                        instagramProfile.username
                    )}
                </button>
            </nav>
        </section>
    `;
}


function instagramRenderProfile() {
    return `
        <section class="mobile-app-screen instagram-screen instagram-profile-screen">

            <header class="instagram-profile-header">
                <button class="instagram-profile-back" data-instagram-home aria-label="Back">‹</button>
                <strong>${mobileEscapeHTML(instagramProfile.username)}</strong>
                <button aria-label="More options">•••</button>
            </header>

            <div class="instagram-profile-info">
                <div class="instagram-profile-top">
                    ${instagramRenderAvatar(
                        instagramProfile.avatar,
                        instagramProfile.username,
                        "profile-avatar"
                    )}

                    <div class="instagram-profile-stats">
                        <div>
                            <strong>${instagramProfile.posts}</strong>
                            <span>posts</span>
                        </div>
                        <div>
                            <strong>${instagramProfile.followers}</strong>
                            <span>followers</span>
                        </div>
                        <div>
                            <strong>${instagramProfile.following}</strong>
                            <span>following</span>
                        </div>
                    </div>
                </div>

                <div class="instagram-profile-bio">
                    <strong>${mobileEscapeHTML(instagramProfile.name)}</strong>
                    <small>${mobileEscapeHTML(instagramProfile.category)}</small>
                    <p>${mobileEscapeHTML(instagramProfile.bio)}</p>
                    <a href="#" class="instagram-profile-website"
                       onclick="return false">
                        ${mobileEscapeHTML(instagramProfile.website)}
                    </a>
                </div>

                <div class="instagram-profile-buttons">
                    <button class="instagram-profile-follow">Following</button>
                    <button class="instagram-profile-message">Message</button>
                    <button class="instagram-profile-add">⌄</button>
                </div>
            </div>

            <div class="instagram-highlights">
                ${instagramHighlights.map(highlight => `
                    <button class="instagram-highlight"
                        data-instagram-highlight="${highlight.id}">
                        <div class="instagram-highlight-image">
                            <img src="${mobileEscapeHTML(highlight.image)}"
                                 alt="${mobileEscapeHTML(highlight.title)}">
                        </div>
                        <span>${mobileEscapeHTML(highlight.title)}</span>
                    </button>
                `).join("")}
            </div>

            <div class="instagram-profile-tabs">
                <button class="active" aria-label="Posts">▦</button>
                <button aria-label="Reels">▣</button>
                <button aria-label="Tagged">♙</button>
            </div>

            <div class="instagram-profile-grid">
                ${instagramPosts.map(post => `
                    <button class="instagram-grid-post"
                        data-instagram-profile-post="${post.id}">
                        <img src="${mobileEscapeHTML(post.image)}"
                             alt="${mobileEscapeHTML(post.caption)}">
                    </button>
                `).join("")}
            </div>

        </section>
    `;
}

function instagramRenderProfilePost(post) {
    if (!post) return "";

    return `
        <section class="mobile-app-screen instagram-screen instagram-single-post">
            <header class="instagram-profile-header">
                <button data-instagram-profile-back aria-label="Back">‹</button>
                <strong>Posts</strong>
                <span></span>
            </header>
            ${instagramRenderPost(post)}
        </section>
    `;
}




function mobileRenderAppScreen(appId) {
    const app = MOBILE_APPS.find(item => item.id === appId);

    if (appId === "messages") {
        return mobileRenderMessagesApp();
    }

    if (appId === "instagram") {
        return mobileRenderInstagram();
    }


    return `
        <section class="mobile-app-screen">
            <header class="mobile-app-header">
                <button class="mobile-back-button">‹</button>
                <span>${app ? app.name : appId}</span>
                <span>···</span>
            </header>
            <div class="mobile-app-placeholder">
                <span>${app ? app.icon : "♡"}</span>
                <h2>${app ? app.name : appId}</h2>
                <p>This little space is coming soon.</p>
                <small>made with love, for Hisae ♡</small>
            </div>
        </section>
    `;
}



function mobileRender(container) {

    container.classList.toggle("dark-mode", mobileDarkMode);

    if (activeMobileApp) {
        container.innerHTML = `
            ${mobileRenderAppScreen(activeMobileApp)}

            <button
                class="mobile-home-indicator"
                aria-label="Return to home screen"
                title="Home"
            ></button>
        `;
    } else if (mobileUnlocked) {
        container.innerHTML = mobileRenderHomeScreen();
    } else {
        container.innerHTML = mobileRenderLockScreen();
    }
}


export function renderMobile() {
    return `<div class="hisae-mobile" id="hisae-mobile"></div>`;
}

export function initMobile(container) {
    const root = container.querySelector("#hisae-mobile");
    if (!root) return;

    mobileUnlocked = false;
    activeMobileApp = null;

    const refresh = () => mobileRender(root);


    root.addEventListener("click", (event) => {

        if (event.target.closest("[data-mobile-theme-toggle]")) {
            mobileDarkMode = !mobileDarkMode;
            refresh();
            return;
        }

        // Unlock
        if (event.target.closest(".mobile-unlock-button")) {
            mobileUnlocked = true;
            refresh();
            return;
        }

        // Open a conversation
        const conversationButton = event.target.closest("[data-message-conversation]");

        if (conversationButton) {
            activeMessageConversation =
                conversationButton.dataset.messageConversation;

            showMessageContactDetails = false;
            refresh();
            return;
        }

        // Open Instagram profile
        if (event.target.closest("[data-instagram-profile]")) {
            instagramCurrentView = "profile";
            instagramSelectedPost = null;
            refresh();
            return;
        }

        // Return to Instagram feed
        if (event.target.closest("[data-instagram-home]")) {
            instagramCurrentView = "feed";
            instagramSelectedPost = null;
            refresh();
            return;
        }

        // Open a post from the profile grid
        const profilePostButton = event.target.closest(
            "[data-instagram-profile-post]"
        );

        if (profilePostButton) {
            instagramSelectedPost =
                profilePostButton.dataset.instagramProfilePost;

            instagramCurrentView = "post";
            refresh();
            return;
        }

        // Return to profile from a post
        if (event.target.closest("[data-instagram-profile-back]")) {
            instagramCurrentView = "profile";
            instagramSelectedPost = null;
            refresh();
            return;
        }

        // Instagram feed navigation
        if (event.target.closest("[data-instagram-feed]")) {
            instagramCurrentView = "feed";
            instagramSelectedPost = null;
            refresh();
            return;
        }

                // Instagram: like
        const likeButton = event.target.closest("[data-instagram-like]");

        if (likeButton) {
            const post = instagramPosts.find(
                item => item.id === likeButton.dataset.instagramLike
            );

            if (post) {
                post.liked = !post.liked;
                post.likes += post.liked ? 1 : -1;
                refresh();
            }
            return;
        }

        // Instagram: save
        const saveButton = event.target.closest("[data-instagram-save]");

        if (saveButton) {
            const post = instagramPosts.find(
                item => item.id === saveButton.dataset.instagramSave
            );

            if (post) {
                post.saved = !post.saved;
                refresh();
            }
            return;
        }

        // Instagram: show comments
        const commentsButton = event.target.closest("[data-instagram-comments]");

        if (commentsButton) {
            const postId = commentsButton.dataset.instagramComments;

            activeInstagramCommentsPost =
                activeInstagramCommentsPost === postId ? null : postId;

            refresh();
            return;
        }

        // Open an app
        const appButton = event.target.closest("[data-mobile-app]");

        if (appButton) {
            activeMobileApp = appButton.dataset.mobileApp;
            activeMessageConversation = null;
            messageSearchQuery = "";
            refresh();
            return;
        }

        // Open contact details
        if (event.target.closest("[data-message-contact-details]")) {
            showMessageContactDetails = true;
            refresh();
            return;
        }

        // Back navigation
        if (event.target.closest(".mobile-back-button")) {
            if (showMessageContactDetails) {
                showMessageContactDetails = false;
            } else if (
                activeMobileApp === "messages" &&
                activeMessageConversation
            ) {
                activeMessageConversation = null;
            } else {
                activeMobileApp = null;
                activeMessageConversation = null;
                messageSearchQuery = "";
            }

            refresh();
        }

            if (event.target.closest(".mobile-home-indicator")) {
        activeMobileApp = null;
        activeMessageConversation = null;
        messageSearchQuery = "";
        refresh();
        return;
    }
    });

    // Search conversations
    root.addEventListener("input", (event) => {
        if (event.target.matches(".mobile-message-search-input")) {
            const cursorPosition = event.target.selectionStart;

            messageSearchQuery = event.target.value;

            const searchArea = root.querySelector(".mobile-conversation-list");

            if (searchArea) {
                const temporary = document.createElement("div");
                temporary.innerHTML = mobileRenderMessagesInbox();

                const newList = temporary.querySelector(".mobile-conversation-list");
                searchArea.replaceWith(newList);
            }

            const newInput = root.querySelector(".mobile-message-search-input");

            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(cursorPosition, cursorPosition);
            }
        }
    });




    refresh();

    mobileInitSwipe(root, refresh);
    mobileInitHomeGesture(root, refresh);

    if (mobileClockInterval) {
        clearInterval(mobileClockInterval);
    }

    mobileClockInterval = setInterval(() => {
        const clock = root.querySelector("[data-mobile-clock]");
        if (clock) clock.textContent = mobileGetTime();
    }, 1000);
}


function mobileInitSwipe(root, refresh) {
    let startY = 0;
    let currentY = 0;
    let tracking = false;

    root.addEventListener("touchstart", event => {
        if (mobileUnlocked) return;

        startY = event.touches[0].clientY;
        currentY = startY;
        tracking = true;
    }, { passive: true });

    root.addEventListener("touchmove", event => {
        if (!tracking || mobileUnlocked) return;

        currentY = event.touches[0].clientY;

        if (startY - currentY > 0) {
            const screen = root.querySelector(".mobile-lock-screen");

            if (screen) {
                const distance = Math.min(startY - currentY, 180);
                screen.style.transform = `translateY(-${distance}px)`;
                screen.style.opacity = 1 - distance / 450;
            }
        }
    }, { passive: true });

    root.addEventListener("touchend", () => {
        if (!tracking || mobileUnlocked) return;

        tracking = false;

        if (startY - currentY > 100) {
            mobileUnlocked = true;
            refresh();
        } else {
            const screen = root.querySelector(".mobile-lock-screen");

            if (screen) {
                screen.style.transition = "transform .3s ease, opacity .3s ease";
                screen.style.transform = "";
                screen.style.opacity = "";
            }
        }
    });
}


function mobileInitHomeGesture(root, refresh) {
    let startY = 0;
    let tracking = false;

    root.addEventListener("touchstart", event => {
        if (!activeMobileApp) return;

        const touch = event.touches[0];

        // Le geste doit commencer près du bas de l'écran
        if (touch.clientY >= window.innerHeight - 110) {
            startY = touch.clientY;
            tracking = true;
        }
    }, { passive: true });

    root.addEventListener("touchend", event => {
        if (!tracking) return;

        tracking = false;

        const endY = event.changedTouches[0].clientY;
        const distance = startY - endY;

        if (distance > 70) {
            activeMobileApp = null;
            activeMessageConversation = null;
            messageSearchQuery = "";
            refresh();
        }
    }, { passive: true });
}


