
import {
    netflixCategories,
    netflixContents
} from "./netflixData.js";

let netflixCurrentView = "home";
let netflixActiveCategory = "all";
let netflixSelectedContent = null;
let netflixSearchQuery = "";
let netflixMyList = ["nf-001", "nf-004"];
let netflixPlaying = false;
let netflixProgress = 0;

function escapeNetflixHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getNetflixContent(id) {
    return netflixContents.find(item => item.id === id);
}

function netflixPoster(content, extraClass = "") {
    return `
        <div class="netflix-poster ${extraClass}"
             style="background: ${content.color}">
            <span class="netflix-poster-decoration">
                ${content.emoji}
            </span>
            <div class="netflix-poster-title">
                ${escapeNetflixHTML(content.title)}
            </div>
            <span class="netflix-poster-year">${content.year}</span>
        </div>
    `;
}

function netflixCard(content) {
    return `
        <button class="netflix-card"
                data-netflix-details="${content.id}">
            ${netflixPoster(content)}
            <div class="netflix-card-info">
                <strong>${escapeNetflixHTML(content.title)}</strong>
                <span>${content.year} · ${content.type}</span>
            </div>
        </button>
    `;
}

function netflixHeader() {
    return `
        <header class="netflix-header">
            <div class="netflix-brand">
                <span class="netflix-logo">N</span>
                <span>NETFLIX</span>
            </div>

            <button class="netflix-profile" data-netflix-profile>
                H
            </button>
        </header>
    `;
}

function netflixBottomNav() {
    return `
        <nav class="netflix-bottom-nav">
            <button data-netflix-view="home"
                class="${netflixCurrentView === "home" ? "active" : ""}">
                <span>⌂</span>
                Home
            </button>

            <button data-netflix-view="search"
                class="${netflixCurrentView === "search" ? "active" : ""}">
                <span>⌕</span>
                Search
            </button>

            <button data-netflix-view="list"
                class="${netflixCurrentView === "list" ? "active" : ""}">
                <span>＋</span>
                My List
            </button>
        </nav>
    `;
}

function netflixFeatured() {
    const featured = netflixContents.find(item => item.featured);

    return `
        <section class="netflix-featured"
            style="background: ${featured.color}">

            <div class="netflix-featured-overlay"></div>

            <div class="netflix-featured-content">
                <span class="netflix-featured-label">
                    ${featured.tag}
                </span>

                <h1>${escapeNetflixHTML(featured.title)}</h1>

                <p>${escapeNetflixHTML(featured.genre)}</p>

                <div class="netflix-featured-actions">
                    <button data-netflix-play="${featured.id}">
                        ▶ Play
                    </button>

                    <button data-netflix-details="${featured.id}">
                        ⓘ Details
                    </button>
                </div>
            </div>
        </section>
    `;
}

function netflixContinueWatching() {
    const items = netflixContents.filter(item => item.progress);

    return `
        <section class="netflix-section">
            <h2>Continue Watching</h2>

            <div class="netflix-horizontal-list">
                ${items.map(item => `
                    <button class="netflix-continue-card"
                        data-netflix-play="${item.id}">

                        ${netflixPoster(item)}

                        <div class="netflix-progress">
                            <span style="width:${item.progress}%"></span>
                        </div>

                        <strong>${escapeNetflixHTML(item.title)}</strong>
                        <small>Continue watching</small>
                    </button>
                `).join("")}
            </div>
        </section>
    `;
}

function netflixContentSection(title, contents) {
    if (!contents.length) return "";

    return `
        <section class="netflix-section">
            <h2>${title}</h2>

            <div class="netflix-horizontal-list">
                ${contents.map(netflixCard).join("")}
            </div>
        </section>
    `;
}

function netflixHome() {
    const popular = netflixContents.filter(item =>
        ["POPULAR", "TRENDING", "NEW"].includes(item.tag)
    );

    return `
        ${netflixFeatured()}

        ${netflixContinueWatching()}

        ${netflixContentSection("Popular on Netflix", popular)}

        ${netflixContentSection(
            "Because you watched romance",
            netflixContents.filter(item =>
                item.genre.toLowerCase().includes("romance")
            )
        )}

        ${netflixContentSection(
            "Something different",
            netflixContents.filter(item =>
                ["anime", "documentary"].includes(item.category)
            )
        )}
    `;
}

function netflixCategoriesBar() {
    return `
        <div class="netflix-categories">
            ${netflixCategories.map(category => `
                <button
                    data-netflix-category="${category.id}"
                    class="${netflixActiveCategory === category.id ? "active" : ""}">
                    ${category.name}
                </button>
            `).join("")}
        </div>
    `;
}

function netflixSearch() {
    const query = netflixSearchQuery.toLowerCase();

    const results = netflixContents.filter(item => {
        const matchesQuery =
            item.title.toLowerCase().includes(query) ||
            item.genre.toLowerCase().includes(query);

        const matchesCategory =
            netflixActiveCategory === "all" ||
            item.category === netflixActiveCategory;

        return matchesQuery && matchesCategory;
    });

    return `
        <div class="netflix-search-screen">
            <h1>Search</h1>

            <div class="netflix-search-input">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search movies, series..."
                    value="${escapeNetflixHTML(netflixSearchQuery)}"
                    data-netflix-search
                >
            </div>

            ${netflixCategoriesBar()}

            <h2>${query ? "Search results" : "Explore"}</h2>

            <div class="netflix-grid">
                ${results.length
                    ? results.map(netflixCard).join("")
                    : `<p class="netflix-empty">No results found ♡</p>`
                }
            </div>
        </div>
    `;
}

function netflixList() {
    const items = netflixMyList
        .map(getNetflixContent)
        .filter(Boolean);

    return `
        <div class="netflix-list-screen">
            <h1>My List</h1>
            <p>Your saved movies and series ♡</p>

            <div class="netflix-grid">
                ${items.length
                    ? items.map(netflixCard).join("")
                    : `<p class="netflix-empty">Your list is empty.</p>`
                }
            </div>
        </div>
    `;
}

function netflixDetails() {
    const content = netflixSelectedContent;
    if (!content) return "";

    const isSaved = netflixMyList.includes(content.id);

    return `
        <div class="netflix-details-screen">

            <button class="netflix-back"
                data-netflix-back>← Back</button>

            ${netflixPoster(content, "netflix-details-poster")}

            <div class="netflix-details-content">

                <span class="netflix-details-tag">
                    ${content.tag || content.type}
                </span>

                <h1>${escapeNetflixHTML(content.title)}</h1>

                <div class="netflix-metadata">
                    ${content.year}
                    · ${content.rating}
                    · ${content.duration}
                </div>

                <p class="netflix-genre">${escapeNetflixHTML(content.genre)}</p>

                <p class="netflix-description">
                    ${escapeNetflixHTML(content.description)}
                </p>

                <button class="netflix-play-button"
                    data-netflix-play="${content.id}">
                    ▶ Play
                </button>

                <button class="netflix-list-button"
                    data-netflix-toggle-list="${content.id}">
                    ${isSaved ? "✓ Remove from My List" : "＋ Add to My List"}
                </button>

                <div class="netflix-more-info">
                    <span>Type</span>
                    <strong>${content.type}</strong>

                    <span>Release year</span>
                    <strong>${content.year}</strong>

                    <span>Genre</span>
                    <strong>${escapeNetflixHTML(content.genre)}</strong>
                </div>
            </div>
        </div>
    `;
}

function netflixPlayer() {
    const content = netflixSelectedContent;
    if (!content) return "";

    return `
        <div class="netflix-player-screen"
            style="background: ${content.color}">

            <button class="netflix-player-back"
                data-netflix-back>✕</button>

            <div class="netflix-player-center">
                <span>${content.emoji}</span>
                <h2>${escapeNetflixHTML(content.title)}</h2>
                <p>Preview player · Hisae's account</p>

                <button data-netflix-toggle-play>
                    ${netflixPlaying ? "Ⅱ Pause" : "▶ Play"}
                </button>
            </div>

            <div class="netflix-player-controls">
                <span>${netflixPlaying ? "Playing" : "Paused"}</span>

                <div class="netflix-player-progress">
                    <span style="width:${netflixProgress}%"></span>
                </div>

                <span>${netflixProgress}%</span>
            </div>
        </div>
    `;
}

export function renderMobileNetflix() {
    let content = "";

    if (netflixCurrentView === "home") {
        content = netflixHome();
    } else if (netflixCurrentView === "search") {
        content = netflixSearch();
    } else if (netflixCurrentView === "list") {
        content = netflixList();
    } else if (netflixCurrentView === "details") {
        content = netflixDetails();
    } else if (netflixCurrentView === "player") {
        content = netflixPlayer();
    }

    return `
        <div class="mobile-netflix">

            ${netflixCurrentView !== "player"
                ? netflixHeader()
                : ""
            }

            <main class="netflix-main">
                ${content}
            </main>

            ${["home", "search", "list"].includes(netflixCurrentView)
                ? netflixBottomNav()
                : ""
            }

        </div>
    `;
}

export function handleMobileNetflixClick(event, refresh) {
    const target = event.target;

    const viewButton = target.closest("[data-netflix-view]");
    if (viewButton) {
        netflixCurrentView = viewButton.dataset.netflixView;
        refresh();
        return true;
    }

    const categoryButton = target.closest("[data-netflix-category]");
    if (categoryButton) {
        netflixActiveCategory = categoryButton.dataset.netflixCategory;
        refresh();
        return true;
    }

    const detailsButton = target.closest("[data-netflix-details]");
    if (detailsButton) {
        netflixSelectedContent = getNetflixContent(
            detailsButton.dataset.netflixDetails
        );
        netflixCurrentView = "details";
        refresh();
        return true;
    }

    const playButton = target.closest("[data-netflix-play]");
    if (playButton) {
        netflixSelectedContent = getNetflixContent(
            playButton.dataset.netflixPlay
        );

        netflixCurrentView = "player";
        netflixPlaying = false;
        netflixProgress = netflixSelectedContent?.progress || 0;

        refresh();
        return true;
    }

    const toggleList = target.closest("[data-netflix-toggle-list]");
    if (toggleList) {
        const id = toggleList.dataset.netflixToggleList;

        if (netflixMyList.includes(id)) {
            netflixMyList = netflixMyList.filter(item => item !== id);
        } else {
            netflixMyList.push(id);
        }

        refresh();
        return true;
    }

    if (target.closest("[data-netflix-toggle-play]")) {
        netflixPlaying = !netflixPlaying;

        if (netflixPlaying) {
            netflixProgress = Math.min(netflixProgress + 5, 99);
        }

        refresh();
        return true;
    }

    if (target.closest("[data-netflix-back]")) {
        netflixCurrentView =
            netflixCurrentView === "player" ? "details" : "home";

        netflixPlaying = false;
        refresh();
        return true;
    }

    if (target.closest("[data-netflix-profile]")) {
        netflixCurrentView = "list";
        refresh();
        return true;
    }

    return false;
}

export function handleMobileNetflixInput(event) {
    if (event.target.matches("[data-netflix-search]")) {
        netflixSearchQuery = event.target.value;

        const position = event.target.selectionStart;

        const main = event.target.closest(".mobile-netflix");
        if (!main) return;

        const oldInput = event.target;
        const html = netflixSearch();

        const container = main.querySelector(".netflix-main");
        if (container) {
            container.innerHTML = html;

            const newInput = container.querySelector("[data-netflix-search]");
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(position, position);
            }
        }
    }
}

export function resetMobileNetflix() {
    netflixCurrentView = "home";
    netflixActiveCategory = "all";
    netflixSelectedContent = null;
    netflixSearchQuery = "";
    netflixPlaying = false;
    netflixProgress = 0;
}
