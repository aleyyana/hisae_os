
import {
    safariBookmarks,
    safariSites,
    safariHistory
} from "../../apps/safari/safariData.js";

let safariView = "home";
let safariCurrentUrl = "hisae.local";
let safariCurrentTab = 0;
let safariTabs = [
    { url: "hisae.local", title: "Hisae's Blog" }
];
let safariVisitedHistory = [...safariHistory];
let safariNavigationStack = ["hisae.local"];
let safariForwardStack = [];
let safariSearchQuery = "";

function safariEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function safariGetSite(url) {
    return safariSites[url] || null;
}

function safariGetTitle(url) {
    return safariGetSite(url)?.title || url;
}

function safariNormalizeUrl(value) {
    let url = value.trim().toLowerCase();

    if (!url) return "hisae.local";

    url = url.replace(/^https?:\/\//, "");
    url = url.replace(/\/$/, "");

    if (!url.includes(".")) {
        url += ".local";
    }

    return url;
}

function safariNavigate(url, refresh) {
    const normalized = safariNormalizeUrl(url);

    if (normalized !== safariCurrentUrl) {
        safariNavigationStack.push(normalized);
        safariForwardStack = [];
    }

    safariCurrentUrl = normalized;
    safariView = "page";
    safariSearchQuery = "";

    safariTabs[safariCurrentTab] = {
        url: normalized,
        title: safariGetTitle(normalized)
    };

    safariVisitedHistory.unshift({
        title: safariGetTitle(normalized),
        url: normalized,
        date: "Today"
    });

    refresh();
}

function safariRenderAddressBar() {
    return `
        <form class="mobile-safari-address" data-safari-address-form>
            <span>⌕</span>
            <input
                type="text"
                name="address"
                value="${safariView === "page" ? safariEscape(safariCurrentUrl) : ""}"
                placeholder="Search or enter website"
                autocomplete="off"
                aria-label="Website address"
            >
            <button type="submit" aria-label="Go">↵</button>
        </form>
    `;
}

function safariRenderHome() {
    const bookmarks = safariBookmarks.map(bookmark => `
        <button class="mobile-safari-bookmark"
            data-safari-url="${safariEscape(bookmark.url)}">
            <span>${bookmark.id === "youtube" ? "▶" :
                bookmark.id === "pinterest" ? "P" :
                bookmark.id === "twitch" ? "◉" : "N"}</span>
            <small>${safariEscape(bookmark.title)}</small>
        </button>
    `).join("");

    return `
        <div class="mobile-safari-home">
            <div class="mobile-safari-welcome">
                <span>YOUR LITTLE CORNER OF THE INTERNET</span>
                <h1>Good afternoon,<br>Hisae <i>♡</i></h1>
                <p>Where would you like to go today?</p>
            </div>

            <div class="mobile-safari-section-title">
                <h2>Favourites</h2>
                <span>♡</span>
            </div>

            <div class="mobile-safari-bookmarks">
                ${bookmarks}
            </div>

            <div class="mobile-safari-section-title">
                <h2>Recently visited</h2>
                <button data-safari-view="history">See all</button>
            </div>

            <div class="mobile-safari-recent">
                ${safariVisitedHistory.slice(0, 4).map(item => `
                    <button data-safari-url="${safariEscape(item.url)}">
                        <span class="mobile-safari-recent-icon">↗</span>
                        <span>
                            <strong>${safariEscape(item.title)}</strong>
                            <small>${safariEscape(item.url)}</small>
                        </span>
                        <i>›</i>
                    </button>
                `).join("")}
            </div>
        </div>
    `;
}

function safariRenderPage() {
    const site = safariGetSite(safariCurrentUrl);

    if (!site) {
        return `
            <div class="mobile-safari-error">
                <span>☁</span>
                <h2>Hmm... can't open this page.</h2>
                <p>The address ${safariEscape(safariCurrentUrl)} could not be found.</p>
                <button data-safari-view="home">Back to start page</button>
            </div>
        `;
    }

    const sections = site.sections.map(section => `
        <article class="mobile-safari-article">
            <span>${safariEscape(section.date)}</span>
            <h2>${safariEscape(section.title)}</h2>
            <p>${safariEscape(section.text)}</p>
            <small>${safariEscape(section.tag)}</small>
        </article>
    `).join("");

    return `
        <div class="mobile-safari-site theme-${safariEscape(site.theme)}">
            <header class="mobile-safari-site-header">
                <span>${safariEscape(site.category)}</span>
                <h1>${safariEscape(site.title)}</h1>
                <p>${safariEscape(site.subtitle)}</p>
            </header>

            <div class="mobile-safari-site-description">
                ${safariEscape(site.description)}
            </div>

            <main class="mobile-safari-site-content">
                ${sections}
            </main>

            <footer class="mobile-safari-site-footer">
                made with love ♡
            </footer>
        </div>
    `;
}

function safariRenderHistory() {
    return `
        <div class="mobile-safari-panel">
            <header>
                <button data-safari-view="home">‹</button>
                <h1>History</h1>
                <button data-safari-clear-history>Clear</button>
            </header>

            <p class="mobile-safari-panel-caption">YOUR RECENT ACTIVITY</p>

            <div class="mobile-safari-history-list">
                ${safariVisitedHistory.map(item => `
                    <button data-safari-url="${safariEscape(item.url)}">
                        <span class="mobile-safari-history-icon">◷</span>
                        <span>
                            <strong>${safariEscape(item.title)}</strong>
                            <small>${safariEscape(item.url)} · ${safariEscape(item.date)}</small>
                        </span>
                        <i>›</i>
                    </button>
                `).join("") || `<p class="mobile-safari-empty">No browsing history yet ♡</p>`}
            </div>
        </div>
    `;
}

function safariRenderTabs() {
    return `
        <div class="mobile-safari-panel">
            <header>
                <button data-safari-view="home">‹</button>
                <h1>Tabs</h1>
                <button data-safari-new-tab>＋</button>
            </header>

            <div class="mobile-safari-tabs-grid">
                ${safariTabs.map((tab, index) => `
                    <button class="mobile-safari-tab-card ${index === safariCurrentTab ? "active" : ""}"
                        data-safari-tab="${index}">
                        <div class="mobile-safari-tab-preview">
                            <span>◉</span>
                            <strong>${safariEscape(tab.title)}</strong>
                            <small>${safariEscape(tab.url)}</small>
                        </div>
                        <span class="mobile-safari-tab-title">
                            ${safariEscape(tab.title)}
                        </span>
                        ${safariTabs.length > 1 ? `
                            <span class="mobile-safari-tab-close"
                                data-safari-close-tab="${index}">×</span>
                        ` : ""}
                    </button>
                `).join("")}
            </div>
        </div>
    `;
}

function safariRenderBottomBar() {
    return `
        <nav class="mobile-safari-toolbar">
            <button data-safari-back aria-label="Back"
                ${safariNavigationStack.length <= 1 ? "disabled" : ""}>‹</button>
            <button data-safari-forward aria-label="Forward"
                ${!safariForwardStack.length ? "disabled" : ""}>›</button>
            <button data-safari-reload aria-label="Reload">↻</button>
            <button data-safari-view="history" aria-label="History">◷</button>
            <button data-safari-view="tabs" aria-label="Tabs">
                <span>${safariTabs.length}</span>
            </button>
        </nav>
    `;
}

export function renderMobileSafari() {
    let content = safariView === "home"
        ? safariRenderHome()
        : safariView === "page"
            ? safariRenderPage()
            : safariView === "history"
                ? safariRenderHistory()
                : safariRenderTabs();

    return `
        <section class="mobile-safari-screen">
            <div class="mobile-safari-topbar">
                <span>Safari</span>
                <span>● ◉ ▰</span>
            </div>

            ${safariRenderAddressBar()}

            <div class="mobile-safari-content">
                ${content}
            </div>

            ${safariRenderBottomBar()}
        </section>
    `;
}

export function handleMobileSafariClick(event, refresh) {
    const target = event.target;

    const urlButton = target.closest("[data-safari-url]");
    if (urlButton) {
        safariNavigate(urlButton.dataset.safariUrl, refresh);
        return true;
    }

    const viewButton = target.closest("[data-safari-view]");
    if (viewButton) {
        safariView = viewButton.dataset.safariView;
        refresh();
        return true;
    }

    const tabButton = target.closest("[data-safari-tab]");
    if (tabButton) {
        safariCurrentTab = Number(tabButton.dataset.safariTab);
        safariCurrentUrl = safariTabs[safariCurrentTab].url;
        safariView = "page";
        refresh();
        return true;
    }

    const closeTab = target.closest("[data-safari-close-tab]");
    if (closeTab) {
        const index = Number(closeTab.dataset.safariCloseTab);

        safariTabs.splice(index, 1);

        if (!safariTabs.length) {
            safariTabs.push({
                url: "hisae.local",
                title: "Hisae's Blog"
            });
        }

        safariCurrentTab = Math.min(
            safariCurrentTab,
            safariTabs.length - 1
        );

        safariCurrentUrl = safariTabs[safariCurrentTab].url;
        safariView = "tabs";
        refresh();
        return true;
    }

    if (target.closest("[data-safari-new-tab]")) {
        safariTabs.push({
            url: "hisae.local",
            title: "Start Page"
        });

        safariCurrentTab = safariTabs.length - 1;
        safariCurrentUrl = "hisae.local";
        safariView = "home";
        refresh();
        return true;
    }

    if (target.closest("[data-safari-back]")) {
        if (safariNavigationStack.length > 1) {
            safariForwardStack.push(safariNavigationStack.pop());
            safariCurrentUrl = safariNavigationStack[
                safariNavigationStack.length - 1
            ];
            safariTabs[safariCurrentTab].url = safariCurrentUrl;
            safariTabs[safariCurrentTab].title = safariGetTitle(safariCurrentUrl);
            safariView = "page";
            refresh();
        }
        return true;
    }

    if (target.closest("[data-safari-forward]")) {
        if (safariForwardStack.length) {
            safariCurrentUrl = safariForwardStack.pop();
            safariNavigationStack.push(safariCurrentUrl);
            safariTabs[safariCurrentTab].url = safariCurrentUrl;
            safariTabs[safariCurrentTab].title = safariGetTitle(safariCurrentUrl);
            safariView = "page";
            refresh();
        }
        return true;
    }

    if (target.closest("[data-safari-reload]")) {
        refresh();
        return true;
    }

    if (target.closest("[data-safari-clear-history]")) {
        safariVisitedHistory = [];
        refresh();
        return true;
    }

    return false;
}

export function handleMobileSafariSubmit(event, refresh) {
    if (!event.target.matches("[data-safari-address-form]")) return false;

    event.preventDefault();

    const input = event.target.elements.address;
    safariNavigate(input.value, refresh);

    return true;
}

export function handleMobileSafariInput(event) {
    if (event.target.name === "address") {
        safariSearchQuery = event.target.value;
    }
}

export function resetMobileSafari() {
    safariView = "home";
    safariCurrentUrl = "hisae.local";
    safariCurrentTab = 0;
    safariTabs = [
        { url: "hisae.local", title: "Hisae's Blog" }
    ];
    safariNavigationStack = ["hisae.local"];
    safariForwardStack = [];
    safariSearchQuery = "";
}
