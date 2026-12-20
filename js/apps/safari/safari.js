
import {
    safariBookmarks,
    safariSites,
    safariHistory
} from "./safariData.js";
import { renderTwitchPage } from "./pages/twitchPage.js";
import { renderYouTubePage }
    from "./pages/youtubePage.js";
import { renderPinterestPage, initPinterestPage }  
from "./pages/pinterestPage.js";
import {
    renderNotionPage,
    initNotionPage
} from "./pages/notionPage.js";




export function renderSafari(container) {
    let tabs = [
        { id: 1, url: "start.local", history: ["start.local"], historyIndex: 0 }
    ];

    let activeTabId = 1;
    let nextTabId = 2;
    let addressValue = "";
    let showBookmarks = true;
    let showHistory = false;

    const escapeHTML = value =>
        String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);

    const activeTab = () =>
        tabs.find(tab => tab.id === activeTabId);

    const getTitle = url => {
        if (url === "start.local") return "Start Page";
        return safariSites[url]?.title || url;
    };

    const navigate = (url, addHistory = true) => {
        const tab = activeTab();
        if (!tab) return;

        const normalized = url.trim().toLowerCase();
        if (!normalized) return;

        let destination = normalized;

        if (safariSites[destination]) {
            // Known local website.
        } else if (destination === "start.local") {
            // Browser start page.
        } else if (destination.includes(" ")) {
            destination = `search.local?q=${encodeURIComponent(url.trim())}`;
        } else if (!destination.includes(".")) {
            destination = `search.local?q=${encodeURIComponent(url.trim())}`;
        } else {
            destination = `search.local?q=${encodeURIComponent(url.trim())}`;
        }

        if (addHistory) {
            tab.history = tab.history.slice(0, tab.historyIndex + 1);
            tab.history.push(destination);
            tab.historyIndex = tab.history.length - 1;
        }

        tab.url = destination;
        addressValue = destination;
        showHistory = false;
        render();
    };

    const goBack = () => {
        const tab = activeTab();
        if (!tab || tab.historyIndex <= 0) return;

        tab.historyIndex--;
        tab.url = tab.history[tab.historyIndex];
        addressValue = tab.url;
        render();
    };

    const goForward = () => {
        const tab = activeTab();
        if (!tab || tab.historyIndex >= tab.history.length - 1) return;

        tab.historyIndex++;
        tab.url = tab.history[tab.historyIndex];
        addressValue = tab.url;
        render();
    };

    const openNewTab = () => {
        const id = nextTabId++;
        tabs.push({
            id,
            url: "start.local",
            history: ["start.local"],
            historyIndex: 0
        });
        activeTabId = id;
        addressValue = "";
        render();
    };

    const closeTab = id => {
        if (tabs.length === 1) {
            tabs[0] = {
                id: tabs[0].id,
                url: "start.local",
                history: ["start.local"],
                historyIndex: 0
            };
            activeTabId = tabs[0].id;
        } else {
            const index = tabs.findIndex(tab => tab.id === id);
            tabs = tabs.filter(tab => tab.id !== id);

            if (activeTabId === id) {
                activeTabId = tabs[Math.max(0, index - 1)].id;
            }
        }

        addressValue = activeTab()?.url || "";
        render();
    };

    const isBookmarked = url =>
        safariBookmarks.some(bookmark => bookmark.url === url);

    const renderTabs = () => tabs.map(tab => `
        <div class="safari-tab ${tab.id === activeTabId ? "active" : ""}"
            data-tab="${tab.id}">
            <span class="safari-tab-favicon">◈</span>
            <span class="safari-tab-title">${escapeHTML(getTitle(tab.url))}</span>
            <button class="safari-tab-close" data-close="${tab.id}"
                aria-label="Close tab">×</button>
        </div>
    `).join("");

    const renderBookmarks = () => `
        <div class="safari-bookmarks">
            ${safariBookmarks.map(bookmark => `
                <button class="safari-bookmark" data-url="${escapeHTML(bookmark.url)}">
                    <span>✧</span>
                    ${escapeHTML(bookmark.title)}
                </button>
            `).join("")}
        </div>
    `;

    const renderStartPage = () => `
        <div class="safari-start-page">
            <div class="safari-start-content">
                <span class="safari-start-eyebrow">YOUR LITTLE CORNER OF THE INTERNET</span>
                <h1>Good evening, Hisae.</h1>
                <p>Where would you like to go today?</p>

                <form class="safari-start-search">
                    <span>⌕</span>
                    <input name="search" placeholder="Search or enter a website..."
                        autocomplete="off">
                </form>

                <div class="safari-start-section">FAVOURITES</div>

                <div class="safari-favourites">
                    ${safariBookmarks.map(bookmark => `
                        <button class="safari-favourite" data-url="${escapeHTML(bookmark.url)}">
                            <span class="safari-favourite-icon">${bookmark.title.charAt(0)}</span>
                            <span>${escapeHTML(bookmark.title)}</span>
                        </button>
                    `).join("")}
                </div>

                <div class="safari-start-footer">
                    <span>♡</span> Take your time. Stay a little.
                </div>
            </div>
        </div>
    `;

    const renderSite = site => `
        <article class="safari-webpage theme-${escapeHTML(site.theme)}">
            <header class="safari-site-header">
                <div class="safari-site-brand">${escapeHTML(site.title)}</div>
                <div class="safari-site-subtitle">${escapeHTML(site.subtitle)}</div>
            </header>

            <div class="safari-site-hero">
                <span>${escapeHTML(site.category)}</span>
                <h1>${escapeHTML(site.description)}</h1>
            </div>

            <div class="safari-site-content">
                ${site.sections.map((section, index) => `
                    <article class="safari-article">
                        <span class="safari-article-date">${escapeHTML(section.date)}</span>
                        <h2>${escapeHTML(section.title)}</h2>
                        <p>${escapeHTML(section.text)}</p>
                        <span class="safari-article-tag">${escapeHTML(section.tag)}</span>
                    </article>
                `).join("")}
            </div>

            <footer class="safari-site-footer">
                Made with care · ${escapeHTML(site.title)}
            </footer>
        </article>
    `;

    const renderSearchResults = query => {
        const results = Object.entries(safariSites).filter(([url, site]) => {
            const text = `${url} ${site.title} ${site.description} ${site.sections.map(section => section.title).join(" ")}`;
            return text.toLowerCase().includes(query.toLowerCase());
        });

        return `
            <div class="safari-search-results">
                <span class="safari-start-eyebrow">SEARCH RESULTS</span>
                <h1>Search results</h1>
                <p>Results for “${escapeHTML(query)}”</p>

                ${results.length ? results.map(([url, site]) => `
                    <button class="safari-search-result" data-url="${escapeHTML(url)}">
                        <span class="safari-result-icon">◈</span>
                        <span>
                            <strong>${escapeHTML(site.title)}</strong>
                            <small>${escapeHTML(url)} · ${escapeHTML(site.description)}</small>
                        </span>
                        <span>↗</span>
                    </button>
                `).join("") : `
                    <div class="safari-no-results">
                        No local results found. Try one of the favourite websites.
                    </div>
                `}
            </div>
        `;
    };

    const renderHistory = () => `
    <div class="safari-search-results">
        <span class="safari-start-eyebrow">YOUR BROWSING HISTORY</span>
        <h1>Recently visited</h1>
        <p>A little trail of places you've been.</p>

        ${safariHistory.map(item => `
            <button class="safari-search-result" data-url="${escapeHTML(item.url)}">
                <span class="safari-result-icon">◷</span>
                <span>
                    <strong>${escapeHTML(item.title)}</strong>
                    <small>${escapeHTML(item.url)} · ${escapeHTML(item.date)}</small>
                </span>
                <span>↗</span>
            </button>
        `).join("")}
    </div>
`;

    const renderPage = () => {
        const url = activeTab()?.url || "start.local";

        if (url === "twitch.local") {
            return renderTwitchPage();
        }

        if (url === "youtube.local") {
            return renderYouTubePage();
        }

        if (url === "pinterest.local") {
            return renderPinterestPage();
        }
    
        if (url === "notion.local") {
            return renderNotionPage();
        }

        if (url === "start.local") return renderStartPage();

        if (url.startsWith("search.local")) {
            const query = new URLSearchParams(url.split("?")[1] || "").get("q") || "";
            return renderSearchResults(query);
        }

        if (showHistory) return renderHistory();

        const site = safariSites[url];
        if (site) return renderSite(site);

        return renderStartPage();
    };

    const render = () => {
        const tab = activeTab();

        container.innerHTML = `
            <div class="safari-app">
                <div class="safari-tabbar">
                    <div class="safari-window-dots">
                        <span></span><span></span><span></span>
                    </div>

                    <div class="safari-tabs">
                        ${renderTabs()}
                    </div>

                    <button class="safari-new-tab" data-action="new-tab"
                        aria-label="New tab">+</button>
                </div>

                <div class="safari-toolbar">
                    <div class="safari-navigation">
                        <button data-action="back" title="Back"
                            ${tab.historyIndex <= 0 ? "disabled" : ""}>‹</button>
                        <button data-action="forward" title="Forward"
                            ${tab.historyIndex >= tab.history.length - 1 ? "disabled" : ""}>›</button>
                        <button data-action="reload" title="Reload">↻</button>
                    </div>

                    <form class="safari-address-form">
                        <span class="safari-lock">♙</span>
                        <input class="safari-address-input"
                            name="address"
                            value="${escapeHTML(tab.url === "start.local" ? "" : tab.url)}"
                            placeholder="Search or enter website name"
                            autocomplete="off">
                        <button type="button" class="safari-address-clear"
                            data-action="clear">×</button>
                    </form>

                    <div class="safari-toolbar-actions">
                        <button data-action="bookmark" title="Bookmark">
                            ${isBookmarked(tab.url) ? "★" : "☆"}
                        </button>
                        <button data-action="history" title="History">◷</button>
                    </div>
                </div>

                ${showBookmarks ? renderBookmarks() : ""}

                <main class="safari-page">
                    ${renderPage()}
                </main>

                <footer class="safari-status">
                    <span>Safari</span>
                    <span>Hisae's private browsing space ♡</span>
                </footer>
            </div>
        `;
    };

    const handleClick = event => {
        const action = event.target.closest("[data-action]")?.dataset.action;
        const tabButton = event.target.closest("[data-tab]");
        const closeButton = event.target.closest("[data-close]");
        const urlButton = event.target.closest("[data-url]");

        if (closeButton) {
            closeTab(Number(closeButton.dataset.close));
            return;
        }

        if (tabButton) {
            activeTabId = Number(tabButton.dataset.tab);
            addressValue = activeTab()?.url || "";
            render();
            return;
        }

        if (urlButton) {
            navigate(urlButton.dataset.url);
            return;
        }

        if (!action) return;

        if (action === "new-tab") openNewTab();
        if (action === "back") goBack();
        if (action === "forward") goForward();

        if (action === "reload") {
            render();
        }

        if (action === "clear") {
            const input = container.querySelector(".safari-address-input");
            if (input) {
                input.value = "";
                input.focus();
            }
        }

        if (action === "bookmark") {
            showBookmarks = !showBookmarks;
            render();
        }

        if (action === "history") {
            showHistory = !showHistory;
            render();
        }
    };

    const handleSubmit = event => {
        if (event.target.matches(".safari-address-form")) {
            event.preventDefault();
            const value = new FormData(event.target).get("address");
            navigate(String(value || ""));
        }

        if (event.target.matches(".safari-start-search")) {
            event.preventDefault();
            const value = new FormData(event.target).get("search");
            navigate(String(value || ""));
        }
    };

    const handleKeydown = event => {
        if (event.key === "Escape") {
            const input = container.querySelector(".safari-address-input");
            if (input && document.activeElement === input) {
                input.blur();
            }
        }
    };

    container.addEventListener("click", handleClick);
    container.addEventListener("submit", handleSubmit);
    container.addEventListener("keydown", handleKeydown);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("submit", handleSubmit);
        container.removeEventListener("keydown", handleKeydown);
    };
}
