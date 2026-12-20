
const YOUTUBE_VIDEOS = [
    {
        id: "v01",
        title: "a little life lately ♡ | tokyo, shopping & slow mornings",
        channel: "Hisae Kitagawa",
        views: "128K views",
        date: "2 days ago",
        duration: "18:42",
        category: "Vlogs",
        thumbnail: "/assets/images/youtube/video-01.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "little moments from the past few weeks. thank you for being here ♡"
    },
    {
        id: "v02",
        title: "my everyday makeup routine | soft glam & glossy lips",
        channel: "Hisae Kitagawa",
        views: "246K views",
        date: "1 week ago",
        duration: "14:08",
        category: "Beauty",
        thumbnail: "/assets/images/youtube/video-02.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "The makeup routine I've been loving lately. Products, tips and little secrets!"
    },
    {
        id: "v03",
        title: "what's on my iphone 17 pro ♡ apps, widgets & aesthetic",
        channel: "Hisae Kitagawa",
        views: "89K views",
        date: "2 weeks ago",
        duration: "12:35",
        category: "Lifestyle",
        thumbnail: "/assets/images/youtube/video-03.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "A little tour of my phone, favourite apps and current setup."
    },
    {
        id: "v04",
        title: "getting ready for a photoshoot | GRWM",
        channel: "Hisae Kitagawa",
        views: "174K views",
        date: "3 weeks ago",
        duration: "21:16",
        category: "Fashion",
        thumbnail: "/assets/images/youtube/video-04.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "Come get ready with me for a little photoshoot day."
    },
    {
        id: "v05",
        title: "late night gaming & chatting with you ♡",
        channel: "Hisae Kitagawa",
        views: "67K views",
        date: "1 month ago",
        duration: "32:51",
        category: "Gaming",
        thumbnail: "/assets/images/youtube/video-05.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "A little gaming session and a lot of chatting."
    },
    {
        id: "v06",
        title: "my current favourites | skincare, fashion & more",
        channel: "Hisae Kitagawa",
        views: "312K views",
        date: "1 month ago",
        duration: "16:20",
        category: "Beauty",
        thumbnail: "/assets/images/youtube/video-06.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "Everything I've been loving recently. Some skincare and fashion favourites."
    },
    {
        id: "v07",
        title: "a weekend in paris ♡ little travel diary",
        channel: "Hisae Kitagawa",
        views: "203K views",
        date: "2 months ago",
        duration: "24:12",
        category: "Vlogs",
        thumbnail: "/assets/images/youtube/video-07.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "A little weekend away, cafés, shopping and beautiful memories."
    },
    {
        id: "v08",
        title: "building my dream desk setup | room makeover",
        channel: "Hisae Kitagawa",
        views: "156K views",
        date: "2 months ago",
        duration: "19:48",
        category: "Lifestyle",
        thumbnail: "/assets/images/youtube/video-08.jpg",
        avatar: "/assets/images/hisae-avatar.jpg",
        description: "Finally showing you my desk and little creative corner."
    }
];

const YOUTUBE_CATEGORIES = [
    "All", "Music", "Vlogs", "Beauty", "Fashion",
    "Gaming", "Lifestyle", "Recently uploaded"
];

const YOUTUBE_SUBSCRIPTIONS = [
    { name: "Hisae Kitagawa", avatar: "/assets/images/hisae-avatar.jpg" },
    { name: "Jenn Im", avatar: "/assets/images/youtube/creator-01.jpg" },
    { name: "Mina Le", avatar: "/assets/images/youtube/creator-02.jpg" },
    { name: "Korean Englishman", avatar: "/assets/images/youtube/creator-03.jpg" },
    { name: "Minsco", avatar: "/assets/images/youtube/creator-04.jpg" },
    { name: "Soo Beauty", avatar: "/assets/images/youtube/creator-05.jpg" }
];

const YOUTUBE_PLAYLISTS = [
    { title: "my videos ♡", count: "42 videos" },
    { title: "favourites", count: "86 videos" },
    { title: "music to work to", count: "31 videos" },
    { title: "comfort videos", count: "18 videos" }
];

let youtubeActiveCategory = "All";
let youtubeSearchQuery = "";
let youtubeCurrentView = "home";
let youtubeCurrentVideo = null;

function youtubeEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function youtubeGetFilteredVideos() {
    return YOUTUBE_VIDEOS.filter(video => {
        const matchesCategory =
            youtubeActiveCategory === "All" ||
            video.category === youtubeActiveCategory;

        const query = youtubeSearchQuery.toLowerCase();

        const matchesSearch =
            !query ||
            `${video.title} ${video.channel} ${video.category}`
                .toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });
}

function youtubeRenderSidebar() {
    return `
        <aside class="yt-sidebar">
            <div class="yt-nav-group">
                <button class="yt-nav-item active" data-view="home">
                    <span>⌂</span> Home
                </button>
                <button class="yt-nav-item" data-view="shorts">
                    <span>▣</span> Shorts
                </button>
                <button class="yt-nav-item" data-view="subscriptions">
                    <span>▤</span> Subscriptions
                </button>
            </div>

            <div class="yt-sidebar-divider"></div>

            <div class="yt-sidebar-heading">You</div>

            <div class="yt-nav-group">
                <button class="yt-nav-item" data-view="channel">
                    <span>◉</span> Your channel
                </button>
                <button class="yt-nav-item" data-view="history">
                    <span>◷</span> History
                </button>
                <button class="yt-nav-item" data-view="playlists">
                    <span>▧</span> Playlists
                </button>
                <button class="yt-nav-item" data-view="liked">
                    <span>♡</span> Liked videos
                </button>
            </div>

            <div class="yt-sidebar-divider"></div>

            <div class="yt-sidebar-heading">Subscriptions</div>

            ${YOUTUBE_SUBSCRIPTIONS.map((sub, index) => `
                <button class="yt-subscription">
                    <img src="${sub.avatar}" alt="">
                    <span>${youtubeEscape(sub.name)}</span>
                    ${index === 0 ? '<i class="yt-live-dot"></i>' : ''}
                </button>
            `).join("")}

            <div class="yt-sidebar-divider"></div>

            <div class="yt-sidebar-footer">
                <p>About&nbsp; Press&nbsp; Copyright</p>
                <p>Contact us&nbsp; Creators</p>
                <p class="yt-copyright">© 2026 Google LLC</p>
            </div>
        </aside>
    `;
}

function youtubeRenderHeader() {
    return `
        <header class="yt-header">
            <div class="yt-header-left">
                <button class="yt-icon-button" data-action="toggle-sidebar">☰</button>
                <div class="yt-logo">
                    <span class="yt-logo-mark">▶</span>
                    <strong>YouTube</strong>
                    <sup>BE</sup>
                </div>
            </div>

            <form class="yt-search" id="yt-search-form">
                <input
                    id="yt-search-input"
                    type="search"
                    placeholder="Search"
                    value="${youtubeEscape(youtubeSearchQuery)}"
                >
                <button type="submit">⌕</button>
            </form>

            <div class="yt-header-right">
                <button class="yt-icon-button" title="Create">＋</button>
                <button class="yt-icon-button" title="Notifications">♧</button>
                <img
                    class="yt-header-avatar"
                    src="/assets/images/hisae-avatar.jpg"
                    alt="Hisae"
                >
            </div>
        </header>
    `;
}

function youtubeRenderVideoCard(video) {
    return `
        <article class="yt-video-card" data-video-id="${video.id}">
            <button class="yt-thumbnail">
                <img src="${video.thumbnail}" alt="">
                <span class="yt-duration">${video.duration}</span>
            </button>

            <div class="yt-video-info">
                <img class="yt-video-avatar" src="${video.avatar}" alt="">

                <div class="yt-video-text">
                    <h3>${youtubeEscape(video.title)}</h3>
                    <p>${youtubeEscape(video.channel)}</p>
                    <p>${youtubeEscape(video.views)} · ${youtubeEscape(video.date)}</p>
                </div>

                <button class="yt-more-button" title="More">⋮</button>
            </div>
        </article>
    `;
}

function youtubeRenderCategories() {
    return `
        <nav class="yt-categories">
            ${YOUTUBE_CATEGORIES.map(category => `
                <button
                    class="yt-category ${youtubeActiveCategory === category ? "active" : ""}"
                    data-category="${category}"
                >
                    ${youtubeEscape(category)}
                </button>
            `).join("")}
        </nav>
    `;
}

function youtubeRenderHome() {
    const videos = youtubeGetFilteredVideos();

    return `
        ${youtubeRenderCategories()}

        <section class="yt-content">
            <div class="yt-video-grid">
                ${videos.length
                    ? videos.map(youtubeRenderVideoCard).join("")
                    : '<p class="yt-empty">No videos found.</p>'
                }
            </div>
        </section>
    `;
}

function youtubeRenderChannel() {
    const videos = YOUTUBE_VIDEOS.filter(video => video.channel === "Hisae Kitagawa");

    return `
        <section class="yt-channel-page">
            <div class="yt-channel-banner"></div>

            <div class="yt-channel-profile">
                <img src="/assets/images/hisae-avatar.jpg" alt="">
                <div>
                    <h1>Hisae Kitagawa</h1>
                    <p>@hisaekitagawa · 248K subscribers · 42 videos</p>
                    <p>fashion, beauty, lifestyle & little moments ♡</p>
                </div>
                <button class="yt-subscribe-button">Subscribed ✓</button>
            </div>

            <nav class="yt-channel-tabs">
                <button class="active" data-channel-tab="videos">Videos</button>
                <button data-channel-tab="shorts">Shorts</button>
                <button data-channel-tab="playlists">Playlists</button>
                <button data-channel-tab="about">About</button>
            </nav>

            <div class="yt-video-grid yt-channel-videos">
                ${videos.map(youtubeRenderVideoCard).join("")}
            </div>
        </section>
    `;
}

function youtubeRenderVideoPlayer(video) {
    return `
        <section class="yt-watch-page">
            <div class="yt-watch-main">
                <div class="yt-player">
                    <div class="yt-player-placeholder">
                        <span class="yt-play-symbol">▶</span>
                        <p>Video preview unavailable</p>
                        <small>This is a fictional local video.</small>
                    </div>
                </div>

                <h2>${youtubeEscape(video.title)}</h2>

                <div class="yt-watch-channel">
                    <img src="${video.avatar}" alt="">
                    <div>
                        <strong>${youtubeEscape(video.channel)}</strong>
                        <small>248K subscribers</small>
                    </div>
                    <button class="yt-subscribe-button">Subscribed</button>
                    <button class="yt-watch-action">♡ Like</button>
                    <button class="yt-watch-action">↗ Share</button>
                </div>

                <div class="yt-description">
                    <strong>${youtubeEscape(video.views)} · ${youtubeEscape(video.date)}</strong>
                    <p>${youtubeEscape(video.description)}</p>
                </div>

                <h3>Comments · 128</h3>

                <div class="yt-comment">
                    <span class="yt-comment-avatar">Y</span>
                    <div><strong>yuna__</strong><p>the vlog is so cute 😭♡</p></div>
                </div>
                <div class="yt-comment">
                    <span class="yt-comment-avatar">M</span>
                    <div><strong>moonlight</strong><p>your videos always make my day!</p></div>
                </div>
                <div class="yt-comment">
                    <span class="yt-comment-avatar">S</span>
                    <div><strong>sorachan</strong><p>we missed you Hisae ♡</p></div>
                </div>
            </div>

            <aside class="yt-watch-recommendations">
                <h3>Up next</h3>
                ${YOUTUBE_VIDEOS
                    .filter(item => item.id !== video.id)
                    .slice(0, 5)
                    .map(item => `
                        <button class="yt-recommendation" data-video-id="${item.id}">
                            <img src="${item.thumbnail}" alt="">
                            <span>
                                <strong>${youtubeEscape(item.title)}</strong>
                                <small>${youtubeEscape(item.channel)}</small>
                                <small>${youtubeEscape(item.views)}</small>
                            </span>
                        </button>
                    `).join("")}
            </aside>
        </section>
    `;
}

function youtubeRenderCurrentView() {
    switch (youtubeCurrentView) {
        case "channel":
            return youtubeRenderChannel();

        case "subscriptions":
            return `
                <section class="yt-content">
                    <h1>Subscriptions</h1>
                    <div class="yt-video-grid">
                        ${YOUTUBE_VIDEOS.map(youtubeRenderVideoCard).join("")}
                    </div>
                </section>
            `;

        case "history":
            return `
                <section class="yt-content">
                    <h1>History</h1>
                    <p class="yt-history-note">Videos you've watched recently.</p>
                    <div class="yt-video-grid">
                        ${YOUTUBE_VIDEOS.slice(0, 4).map(youtubeRenderVideoCard).join("")}
                    </div>
                </section>
            `;

        case "playlists":
            return `
                <section class="yt-content">
                    <h1>Playlists</h1>
                    <div class="yt-playlist-grid">
                        ${YOUTUBE_PLAYLISTS.map((playlist, index) => `
                            <div class="yt-playlist-card">
                                <div class="yt-playlist-cover">♫</div>
                                <h3>${youtubeEscape(playlist.title)}</h3>
                                <p>${youtubeEscape(playlist.count)}</p>
                            </div>
                        `).join("")}
                    </div>
                </section>
            `;

        case "liked":
            return `
                <section class="yt-content">
                    <h1>Liked videos</h1>
                    <div class="yt-video-grid">
                        ${YOUTUBE_VIDEOS.slice(0, 3).map(youtubeRenderVideoCard).join("")}
                    </div>
                </section>
            `;

        case "shorts":
            return `
                <section class="yt-content">
                    <h1>Shorts</h1>
                    <p class="yt-history-note">Short videos from your subscriptions.</p>
                    <div class="yt-video-grid">
                        ${YOUTUBE_VIDEOS.slice(0, 4).map(youtubeRenderVideoCard).join("")}
                    </div>
                </section>
            `;

        default:
            return youtubeRenderHome();
    }
}

export function renderYouTubePage() {
    youtubeCurrentView = "home";
    youtubeActiveCategory = "All";
    youtubeSearchQuery = "";
    youtubeCurrentVideo = null;

    return `
        <div class="yt-app">
            ${youtubeRenderHeader()}

            <div class="yt-layout">
                ${youtubeRenderSidebar()}

                <main class="yt-main" id="yt-main">
                    ${youtubeRenderCurrentView()}
                </main>
            </div>
        </div>
    `;
}

export function initYouTubePage(container) {
    container.addEventListener("click", event => {
        const videoCard = event.target.closest("[data-video-id]");

        if (videoCard) {
            youtubeCurrentVideo = YOUTUBE_VIDEOS.find(
                video => video.id === videoCard.dataset.videoId
            );

            if (youtubeCurrentVideo) {
                const main = container.querySelector("#yt-main");
                main.innerHTML = youtubeRenderVideoPlayer(youtubeCurrentVideo);
            }
            return;
        }

        const category = event.target.closest("[data-category]");
        if (category) {
            youtubeActiveCategory = category.dataset.category;
            const main = container.querySelector("#yt-main");
            main.innerHTML = youtubeRenderHome();
            return;
        }

        const nav = event.target.closest("[data-view]");
        if (nav) {
            youtubeCurrentView = nav.dataset.view;
            youtubeCurrentVideo = null;

            container.querySelector("#yt-main").innerHTML =
                youtubeRenderCurrentView();

            container.querySelectorAll(".yt-nav-item").forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.view === youtubeCurrentView
                );
            });
        }
    });

    container.addEventListener("submit", event => {
        if (event.target.id !== "yt-search-form") return;

        event.preventDefault();

        youtubeSearchQuery = container
            .querySelector("#yt-search-input")
            .value.trim();

        youtubeCurrentView = "home";
        container.querySelector("#yt-main").innerHTML = youtubeRenderHome();
    });
}
