
import {
    instagramProfile,
    instagramStories,
    instagramHighlights,
    instagramPosts
} from "./instagramData.js";

let instagramCurrentView = "feed";
let instagramSelectedPost = null;
let instagramActiveStoryIndex = null;
let activeInstagramCommentsPost = null;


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

function formatCount(value) {
    return new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(value);
}

function renderAvatar(src, username, extraClass = "") {
    return `
        <div class="instagram-avatar ${extraClass}">
            <img
                src="${escapeHTML(src)}"
                alt="${escapeHTML(username)}"
                onerror="this.style.display='none'; this.parentElement.classList.add('avatar-fallback')"
            >
            <span>${escapeHTML(username?.[0]?.toUpperCase() || "?")}</span>
        </div>
    `;
}


// =========================================
// STORIES
// =========================================

function renderStories() {
    return `
        <div class="instagram-stories">

            ${instagramStories.map((story, index) => `
                <button
                    class="instagram-story"
                    data-instagram-story="${story.id}"
                >
                    <div class="instagram-story-ring ${story.viewed ? "viewed" : ""}">

                        <img
                            src="${escapeHTML(
                                story.isOwn
                                    ? instagramProfile.avatar
                                    : story.image
                            )}"
                            alt="${escapeHTML(story.username)}"
                        >

                        ${story.isOwn ? `
                            <span class="instagram-story-add">+</span>
                        ` : ""}

                    </div>

                    <span>
                        ${escapeHTML(story.username)}
                    </span>
                </button>
            `).join("")}

        </div>
    `;
}

function renderStoryViewer() {
    const story = instagramStories[instagramActiveStoryIndex];

    if (!story) return "";

    return `
        <section class="instagram-story-viewer">

            <div class="instagram-story-progress">
                ${instagramStories.map((item, index) => `
                    <div class="instagram-story-progress-track">
                        <div
                            class="instagram-story-progress-fill"
                            style="width: ${
                                index < instagramActiveStoryIndex
                                    ? "100%"
                                    : index === instagramActiveStoryIndex
                                        ? "35%"
                                        : "0%"
                            }"
                        ></div>
                    </div>
                `).join("")}
            </div>

            <header class="instagram-story-viewer-header">

                ${renderAvatar(
                    story.isOwn
                        ? instagramProfile.avatar
                        : story.image,
                    story.username
                )}

                <strong>${escapeHTML(story.username)}</strong>
                <span>now</span>

                <button
                    data-instagram-close-story
                    aria-label="Close story"
                >×</button>

            </header>

            <img
                class="instagram-story-viewer-image"
                src="${escapeHTML(story.image)}"
                alt="Instagram story"
            >

            <button
                class="instagram-story-nav instagram-story-prev"
                data-instagram-story-prev
                aria-label="Previous story"
            ></button>

            <button
                class="instagram-story-nav instagram-story-next"
                data-instagram-story-next
                aria-label="Next story"
            ></button>

            <div class="instagram-story-reply">
                <input
                    type="text"
                    placeholder="Reply to story..."
                    disabled
                >
                <span>♡</span>
            </div>

        </section>
    `;
}


// =========================================
// POSTS
// =========================================

function renderPost(post) {
    const commentsOpen = activeInstagramCommentsPost === post.id;

    return `
        <article class="instagram-post">

            <header class="instagram-post-header">

                <div class="instagram-post-user">

                    ${renderAvatar(
                        post.avatar || instagramProfile.avatar,
                        post.username
                    )}

                    <div>
                        <strong>${escapeHTML(post.username)}</strong>
                        <small>${escapeHTML(post.location || "")}</small>
                    </div>

                </div>

                <button
                    class="instagram-more-button"
                    aria-label="More options"
                >•••</button>

            </header>

            <div class="instagram-post-image">
                <img
                    src="${escapeHTML(post.image)}"
                    alt="Instagram post by ${escapeHTML(post.username)}"
                >
            </div>

            <div class="instagram-post-actions">

                <div class="instagram-action-left">

                    <button
                        class="instagram-action ${post.liked ? "is-liked" : ""}"
                        data-instagram-like="${post.id}"
                        aria-label="Like"
                    >
                        ${post.liked ? "♥" : "♡"}
                    </button>

                    <button
                        class="instagram-action"
                        data-instagram-comments="${post.id}"
                        aria-label="Comments"
                    >○</button>

                    <button
                        class="instagram-action"
                        aria-label="Share"
                    >➤</button>

                </div>

                <button
                    class="instagram-action instagram-save ${post.saved ? "is-saved" : ""}"
                    data-instagram-save="${post.id}"
                    aria-label="Save"
                >
                    ${post.saved ? "▣" : "♧"}
                </button>

            </div>

            <div class="instagram-post-content">

                <strong>${formatCount(post.likes)} likes</strong>

                <p>
                    <b>${escapeHTML(post.username)}</b>
                    ${escapeHTML(post.caption)}
                </p>

                ${post.comments?.length ? `
                    <button
                        class="instagram-view-comments"
                        data-instagram-comments="${post.id}"
                    >
                        View all ${post.comments.length} comments
                    </button>
                ` : ""}

                ${commentsOpen ? `
                    <div class="instagram-comments">
                        ${(post.comments || []).map(comment => `
                            <p>
                                <b>${escapeHTML(comment.username)}</b>
                                ${escapeHTML(comment.text)}
                            </p>
                        `).join("")}
                    </div>
                ` : ""}

                <small class="instagram-post-date">
                    ${escapeHTML(post.date || "")}
                </small>

            </div>

        </article>
    `;
}


// =========================================
// PROFILE
// =========================================

function renderProfile() {
    return `
        <section class="mobile-app-screen instagram-screen instagram-profile-screen">

            <header class="instagram-profile-header">

                <button
                    data-instagram-home
                    aria-label="Back to feed"
                >‹</button>

                <strong>
                    ${escapeHTML(instagramProfile.username)}
                    ${instagramProfile.verified ? "✓" : ""}
                </strong>

                <button aria-label="More options">•••</button>

            </header>

            <div class="instagram-profile-info">

                <div class="instagram-profile-top">

                    ${renderAvatar(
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

                    <strong>${escapeHTML(instagramProfile.name)}</strong>

                    <small>${escapeHTML(instagramProfile.category)}</small>

                    <p>${escapeHTML(instagramProfile.bio)}</p>

                    <a
                        href="#"
                        class="instagram-profile-website"
                        onclick="return false"
                    >
                        ${escapeHTML(instagramProfile.website)}
                    </a>

                </div>

                <div class="instagram-profile-buttons">

                    <button class="instagram-profile-follow">
                        Following
                    </button>

                    <button class="instagram-profile-message">
                        Message
                    </button>

                    <button class="instagram-profile-add">
                        ⌄
                    </button>

                </div>

            </div>

            <div class="instagram-highlights">

                ${instagramHighlights.map(highlight => `
                    <button class="instagram-highlight">

                        <div class="instagram-highlight-image">
                            <img
                                src="${escapeHTML(highlight.image)}"
                                alt="${escapeHTML(highlight.title)}"
                            >
                        </div>

                        <span>${escapeHTML(highlight.title)}</span>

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
                    <button
                        class="instagram-grid-post"
                        data-instagram-profile-post="${post.id}"
                    >
                        <img
                            src="${escapeHTML(post.image)}"
                            alt="${escapeHTML(post.caption)}"
                        >
                    </button>
                `).join("")}

            </div>

        </section>
    `;
}


// =========================================
// SINGLE POST FROM PROFILE
// =========================================

function renderProfilePost(post) {
    if (!post) return "";

    return `
        <section class="mobile-app-screen instagram-screen instagram-single-post">

            <header class="instagram-profile-header">

                <button
                    data-instagram-profile-back
                    aria-label="Back to profile"
                >‹</button>

                <strong>Posts</strong>

                <span></span>

            </header>

            ${renderPost(post)}

        </section>
    `;
}


// =========================================
// MAIN INSTAGRAM RENDER
// =========================================

export function renderMobileInstagram() {

    if (instagramActiveStoryIndex !== null) {
        return renderStoryViewer();
    }

    if (instagramCurrentView === "profile") {
        return renderProfile();
    }

    if (instagramCurrentView === "post") {
        const post = instagramPosts.find(
            item => item.id === instagramSelectedPost
        );

        return renderProfilePost(post);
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

            ${renderStories()}

            <div class="instagram-feed">
                ${instagramPosts.map(renderPost).join("")}
            </div>

            <nav class="instagram-bottom-nav">

                <button
                    data-instagram-feed
                    class="active"
                    aria-label="Home"
                >⌂</button>

                <button aria-label="Search">⌕</button>

                <button aria-label="Create">⊕</button>

                <button aria-label="Reels">▣</button>

                <button
                    data-instagram-profile
                    aria-label="Profile"
                >
                    ${renderAvatar(
                        instagramProfile.avatar,
                        instagramProfile.username
                    )}
                </button>

            </nav>

        </section>
    `;
}


// =========================================
// INTERACTIONS
// =========================================

export function handleMobileInstagramClick(event, refresh) {

    // Open a story
    const storyButton = event.target.closest("[data-instagram-story]");

    if (storyButton) {

        const index = instagramStories.findIndex(
            story => story.id === storyButton.dataset.instagramStory
        );

        if (index !== -1) {
            instagramActiveStoryIndex = index;
            instagramStories[index].viewed = true;
            refresh();
        }

        return true;
    }


    // Next story
    if (event.target.closest("[data-instagram-story-next]")) {

        if (instagramActiveStoryIndex < instagramStories.length - 1) {
            instagramActiveStoryIndex++;
            instagramStories[instagramActiveStoryIndex].viewed = true;
        } else {
            instagramActiveStoryIndex = null;
        }

        refresh();
        return true;
    }


    // Previous story
    if (event.target.closest("[data-instagram-story-prev]")) {

        if (instagramActiveStoryIndex > 0) {
            instagramActiveStoryIndex--;
        }

        refresh();
        return true;
    }


    // Close story
    if (event.target.closest("[data-instagram-close-story]")) {
        instagramActiveStoryIndex = null;
        refresh();
        return true;
    }


    // Open profile
    if (event.target.closest("[data-instagram-profile]")) {
        instagramCurrentView = "profile";
        instagramSelectedPost = null;
        refresh();
        return true;
    }


    // Back to feed
    if (event.target.closest("[data-instagram-home]")) {
        instagramCurrentView = "feed";
        instagramSelectedPost = null;
        refresh();
        return true;
    }


    // Open post from profile
    const profilePostButton = event.target.closest(
        "[data-instagram-profile-post]"
    );

    if (profilePostButton) {
        instagramSelectedPost =
            profilePostButton.dataset.instagramProfilePost;

        instagramCurrentView = "post";
        refresh();
        return true;
    }


    // Back to profile
    if (event.target.closest("[data-instagram-profile-back]")) {
        instagramCurrentView = "profile";
        instagramSelectedPost = null;
        refresh();
        return true;
    }


    // Feed navigation
    if (event.target.closest("[data-instagram-feed]")) {
        instagramCurrentView = "feed";
        instagramSelectedPost = null;
        refresh();
        return true;
    }


    // Like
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

        return true;
    }


    // Save
    const saveButton = event.target.closest("[data-instagram-save]");

    if (saveButton) {
        const post = instagramPosts.find(
            item => item.id === saveButton.dataset.instagramSave
        );

        if (post) {
            post.saved = !post.saved;
            refresh();
        }

        return true;
    }


    // Comments
    const commentsButton = event.target.closest("[data-instagram-comments]");

    if (commentsButton) {
        const postId = commentsButton.dataset.instagramComments;

        activeInstagramCommentsPost =
            activeInstagramCommentsPost === postId ? null : postId;

        refresh();
        return true;
    }

    return false;
}


// =========================================
// RESET
// =========================================

export function resetMobileInstagram() {
    instagramCurrentView = "feed";
    instagramSelectedPost = null;
    instagramActiveStoryIndex = null;
    activeInstagramCommentsPost = null;
}
