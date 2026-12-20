
/* =========================================
   HISAE'S NOTION — CREATOR HUB
========================================= */

const NOTION_PROFILE = {
    name: "Hisae Kitagawa",
    email: "hisae.kitagawa@gmail.com",
    avatar: "/assets/images/hisae-avatar.jpg",
    workspace: "hisae's workspace"
};

const NOTION_TASKS = [
    { id: "t1", title: "Edit December vlog", category: "Content", due: "Dec 20", done: false, priority: "High" },
    { id: "t2", title: "Send final campaign assets to Daniel", category: "Brand Deals", due: "Dec 20", done: false, priority: "High" },
    { id: "t3", title: "Film skincare routine", category: "Content", due: "Dec 21", done: false, priority: "Medium" },
    { id: "t4", title: "Prepare Instagram story drafts", category: "Social Media", due: "Dec 21", done: true, priority: "Medium" },
    { id: "t5", title: "Reply to collaboration emails", category: "Brand Deals", due: "Dec 22", done: false, priority: "High" },
    { id: "t6", title: "Organise camera roll", category: "Personal", due: "Dec 23", done: false, priority: "Low" },
    { id: "t7", title: "Plan January content", category: "Content", due: "Dec 26", done: false, priority: "High" },
    { id: "t8", title: "Update monthly expenses", category: "Finance", due: "Dec 28", done: true, priority: "Low" }
];

const NOTION_CONTENT = [
    {
        id: "c1",
        title: "December vlog — little moments",
        platform: "YouTube",
        type: "Video",
        date: "Dec 20, 2026",
        status: "Editing",
        color: "pink"
    },
    {
        id: "c2",
        title: "Winter outfit carousel",
        platform: "Instagram",
        type: "Carousel",
        date: "Dec 21, 2026",
        status: "Ready",
        color: "purple"
    },
    {
        id: "c3",
        title: "Skincare routine",
        platform: "YouTube",
        type: "Video",
        date: "Dec 23, 2026",
        status: "Planning",
        color: "blue"
    },
    {
        id: "c4",
        title: "December photo dump",
        platform: "Instagram",
        type: "Post",
        date: "Dec 24, 2026",
        status: "Draft",
        color: "pink"
    },
    {
        id: "c5",
        title: "Get ready with me",
        platform: "TikTok",
        type: "Short video",
        date: "Dec 26, 2026",
        status: "Planning",
        color: "orange"
    },
    {
        id: "c6",
        title: "Year in review",
        platform: "YouTube",
        type: "Video",
        date: "Dec 30, 2026",
        status: "Idea",
        color: "purple"
    },
    {
        id: "c7",
        title: "New year moodboard",
        platform: "Pinterest",
        type: "Board",
        date: "Jan 02, 2027",
        status: "Idea",
        color: "blue"
    }
];

const NOTION_BRANDS = [
    {
        id: "b1",
        brand: "Olive Young Global",
        project: "Winter skincare campaign",
        platform: "Instagram + TikTok",
        deadline: "Dec 22, 2026",
        payment: "€1,800",
        status: "In progress"
    },
    {
        id: "b2",
        brand: "Maison de Fleur",
        project: "Holiday collection",
        platform: "Instagram",
        deadline: "Dec 18, 2026",
        payment: "€950",
        status: "Completed"
    },
    {
        id: "b3",
        brand: "Studio Lumière",
        project: "Creative photoshoot",
        platform: "Photography",
        deadline: "Jan 08, 2027",
        payment: "€600",
        status: "Upcoming"
    },
    {
        id: "b4",
        brand: "Rom&nd",
        project: "Spring beauty launch",
        platform: "YouTube + Instagram",
        deadline: "Jan 15, 2027",
        payment: "€2,400",
        status: "Negotiating"
    }
];

const NOTION_IDEAS = [
    { id: "i1", title: "things I wish I knew in my early twenties", category: "Lifestyle", platform: "YouTube", status: "To develop" },
    { id: "i2", title: "my favourite korean beauty products", category: "Beauty", platform: "YouTube", status: "To develop" },
    { id: "i3", title: "a week without social media", category: "Personal", platform: "YouTube", status: "Maybe" },
    { id: "i4", title: "winter outfits I keep repeating", category: "Fashion", platform: "TikTok", status: "Ready" },
    { id: "i5", title: "late night desk reset", category: "Lifestyle", platform: "TikTok", status: "To develop" },
    { id: "i6", title: "my current everyday makeup", category: "Beauty", platform: "Instagram", status: "Ready" },
    { id: "i7", title: "things that make my apartment feel like home", category: "Personal", platform: "YouTube", status: "Maybe" }
];

const NOTION_SCRIPTS = [
    {
        id: "s1",
        title: "December vlog",
        subtitle: "little moments, slow days & christmas lights",
        updated: "Edited yesterday",
        emoji: "🎥",
        preview: "Intro: Hey everyone, welcome back to my channel..."
    },
    {
        id: "s2",
        title: "Skincare routine",
        subtitle: "my current morning and evening routine",
        updated: "Edited Dec 17",
        emoji: "🧴",
        preview: "Opening shot: products on vanity, natural morning light..."
    },
    {
        id: "s3",
        title: "Year in review",
        subtitle: "a little look back at 2026",
        updated: "Edited Dec 15",
        emoji: "♡",
        preview: "I don't really know where to start with this year..."
    }
];

const NOTION_NOTES = [
    {
        id: "n1",
        title: "January ideas",
        date: "Dec 18",
        text: "More personal videos. Less pressure to post every single day. Try a new editing style."
    },
    {
        id: "n2",
        title: "Things to buy",
        date: "Dec 16",
        text: "SD card, camera battery, desk lamp, new notebook, storage boxes."
    },
    {
        id: "n3",
        title: "A reminder",
        date: "Dec 12",
        text: "It's okay to take a day off. Not everything needs to become content."
    },
    {
        id: "n4",
        title: "Video references",
        date: "Dec 09",
        text: "Look at the pacing of the last Mina Le video. Save the colour grading reference."
    }
];

const NOTION_PAGES = [
    { id: "home", icon: "⌂", title: "Home", group: "main" },
    { id: "calendar", icon: "▦", title: "Content Calendar", group: "main" },
    { id: "brands", icon: "✧", title: "Brand Deals", group: "main" },
    { id: "ideas", icon: "✎", title: "Video Ideas", group: "main" },
    { id: "tasks", icon: "☑", title: "To-do List", group: "main" },
    { id: "scripts", icon: "▤", title: "Video Scripts", group: "main" },
    { id: "social", icon: "◎", title: "Social Media", group: "main" },
    { id: "finance", icon: "₩", title: "Finance Tracker", group: "main" },
    { id: "notes", icon: "♡", title: "Personal Notes", group: "private" }
];

let notionCurrentPage = "home";
let notionSearch = "";
let notionTaskFilter = "All";
let notionContentFilter = "All";
let notionSelectedScript = null;
let notionSelectedNote = null;
let notionActiveCalendarMonth = "December 2026";

/* =========================================
   HELPERS
========================================= */

function notionEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function notionStatusClass(value = "") {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function notionPageTitle() {
    return NOTION_PAGES.find(page => page.id === notionCurrentPage)?.title || "Home";
}

/* =========================================
   SIDEBAR
========================================= */

function notionRenderSidebar() {
    return `
        <aside class="notion-sidebar">
            <div class="notion-workspace">
                <div class="notion-workspace-icon">h.</div>
                <div class="notion-workspace-info">
                    <strong>${notionEscape(NOTION_PROFILE.workspace)}</strong>
                    <small>Personal workspace</small>
                </div>
                <button class="notion-sidebar-menu" title="Workspace menu">⌄</button>
            </div>

            <div class="notion-sidebar-search">
                <span>⌕</span>
                <input type="search" id="notion-sidebar-search"
                    placeholder="Quick search"
                    value="${notionEscape(notionSearch)}">
            </div>

            <nav class="notion-sidebar-nav">
                <button class="notion-nav-item" data-notion-page="home">
                    <span>⌂</span> Search
                </button>
                <button class="notion-nav-item" data-notion-page="home">
                    <span>◷</span> Updates
                </button>
                <button class="notion-nav-item" data-notion-page="home">
                    <span>⚙</span> Settings
                </button>
            </nav>

            <div class="notion-sidebar-section">
                <div class="notion-sidebar-label">WORKSPACE</div>

                ${NOTION_PAGES.filter(page => page.group === "main").map(page => `
                    <button class="notion-page-link ${notionCurrentPage === page.id ? "active" : ""}"
                        data-notion-page="${page.id}">
                        <span class="notion-page-icon">${page.icon}</span>
                        <span>${notionEscape(page.title)}</span>
                    </button>
                `).join("")}
            </div>

            <div class="notion-sidebar-section">
                <div class="notion-sidebar-label">PRIVATE</div>

                ${NOTION_PAGES.filter(page => page.group === "private").map(page => `
                    <button class="notion-page-link ${notionCurrentPage === page.id ? "active" : ""}"
                        data-notion-page="${page.id}">
                        <span class="notion-page-icon">${page.icon}</span>
                        <span>${notionEscape(page.title)}</span>
                    </button>
                `).join("")}
            </div>

            <div class="notion-sidebar-bottom">
                <img src="${NOTION_PROFILE.avatar}" alt="">
                <div>
                    <strong>${notionEscape(NOTION_PROFILE.name)}</strong>
                    <small>${notionEscape(NOTION_PROFILE.email)}</small>
                </div>
                <button title="Account">···</button>
            </div>
        </aside>
    `;
}

/* =========================================
   TOP BAR
========================================= */

function notionRenderTopbar() {
    return `
        <header class="notion-topbar">
            <div class="notion-breadcrumb">
                <span>h.</span>
                <span class="notion-breadcrumb-divider">/</span>
                <strong>${notionEscape(notionPageTitle())}</strong>
            </div>

            <div class="notion-topbar-actions">
                <span class="notion-updated">Last edited just now</span>
                <button class="notion-share-button">Share</button>
                <button class="notion-more-button">···</button>
            </div>
        </header>
    `;
}

/* =========================================
   COMPONENTS
========================================= */

function notionRenderTask(task) {
    return `
        <label class="notion-task-row ${task.done ? "completed" : ""}">
            <input type="checkbox" data-notion-task="${task.id}" ${task.done ? "checked" : ""}>
            <span class="notion-task-check"></span>
            <span class="notion-task-title">${notionEscape(task.title)}</span>
            <span class="notion-task-category">${notionEscape(task.category)}</span>
            <span class="notion-task-priority ${notionStatusClass(task.priority)}">${notionEscape(task.priority)}</span>
            <span class="notion-task-date">${notionEscape(task.due)}</span>
        </label>
    `;
}

function notionRenderContentRow(item) {
    return `
        <div class="notion-database-row">
            <div class="notion-database-title">
                <span class="notion-document-icon">▤</span>
                <strong>${notionEscape(item.title)}</strong>
            </div>
            <span class="notion-platform">${notionEscape(item.platform)}</span>
            <span class="notion-status ${notionStatusClass(item.status)}">${notionEscape(item.status)}</span>
            <span class="notion-database-date">${notionEscape(item.date)}</span>
        </div>
    `;
}

function notionRenderSectionTitle(icon, title, action = "") {
    return `
        <div class="notion-section-heading">
            <h2><span>${icon}</span>${title}</h2>
            ${action}
        </div>
    `;
}

/* =========================================
   HOME DASHBOARD
========================================= */

function notionRenderHome() {
    const completed = NOTION_TASKS.filter(task => task.done).length;
    const pending = NOTION_TASKS.filter(task => !task.done).length;

    return `
        <div class="notion-page-content">
            <div class="notion-cover notion-cover-home"></div>

            <div class="notion-page-inner">
                <div class="notion-page-emoji">🎀</div>
                <h1 class="notion-page-title">Hisae's Creator Hub</h1>
                <p class="notion-page-description">
                    a little space to organise all the things ♡
                </p>

                <div class="notion-greeting">
                    <h2>Good evening, Hisae ✨</h2>
                    <p>Take a breath. Let's see what's happening this week.</p>
                </div>

                <div class="notion-stats-grid">
                    <div class="notion-stat-card">
                        <span>☑</span>
                        <small>Tasks completed</small>
                        <strong>${completed} / ${NOTION_TASKS.length}</strong>
                    </div>
                    <div class="notion-stat-card">
                        <span>◷</span>
                        <small>Tasks remaining</small>
                        <strong>${pending}</strong>
                    </div>
                    <div class="notion-stat-card">
                        <span>✧</span>
                        <small>Upcoming content</small>
                        <strong>${NOTION_CONTENT.length} posts</strong>
                    </div>
                    <div class="notion-stat-card">
                        <span>♡</span>
                        <small>Active collaborations</small>
                        <strong>${NOTION_BRANDS.filter(brand => brand.status !== "Completed").length}</strong>
                    </div>
                </div>

                <div class="notion-home-columns">
                    <section>
                        ${notionRenderSectionTitle("☑", "Today's priorities",
                            '<button data-notion-page="tasks">View all →</button>')}

                        <div class="notion-task-list notion-home-task-list">
                            ${NOTION_TASKS.filter(task => !task.done).slice(0, 4).map(notionRenderTask).join("")}
                        </div>
                    </section>

                    <section>
                        ${notionRenderSectionTitle("✧", "Next up",
                            '<button data-notion-page="calendar">Calendar →</button>')}

                        <div class="notion-upcoming-list">
                            ${NOTION_CONTENT.slice(0, 4).map(item => `
                                <div class="notion-upcoming-item">
                                    <span class="notion-upcoming-dot ${item.color}"></span>
                                    <div>
                                        <strong>${notionEscape(item.title)}</strong>
                                        <small>${notionEscape(item.date)} · ${notionEscape(item.platform)}</small>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    </section>
                </div>

                <section class="notion-quick-links">
                    ${notionRenderSectionTitle("✦", "Quick access")}
                    <div class="notion-quick-grid">
                        ${NOTION_PAGES.filter(page => page.id !== "home").slice(0, 6).map(page => `
                            <button class="notion-quick-card" data-notion-page="${page.id}">
                                <span>${page.icon}</span>
                                <strong>${notionEscape(page.title)}</strong>
                                <small>Open page →</small>
                            </button>
                        `).join("")}
                    </div>
                </section>

                <div class="notion-home-footer">
                    made with love, coffee & too many ideas ♡
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   CONTENT CALENDAR
========================================= */

function notionRenderCalendar() {
    const filtered = NOTION_CONTENT.filter(item =>
        notionContentFilter === "All" || item.status === notionContentFilter
    );

    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">🗓️</div>
                <h1 class="notion-page-title">Content Calendar</h1>
                <p class="notion-page-description">all the little things going live ♡</p>

                <div class="notion-view-tabs">
                    <button class="active">▤ Table</button>
                    <button>▦ Calendar</button>
                    <button>▥ Board</button>
                </div>

                <div class="notion-database-toolbar">
                    <div class="notion-filter-buttons">
                        ${["All", "Idea", "Planning", "Editing", "Ready", "Draft"].map(status => `
                            <button class="${notionContentFilter === status ? "active" : ""}"
                                data-notion-content-filter="${status}">
                                ${status}
                            </button>
                        `).join("")}
                    </div>
                    <span>${filtered.length} entries</span>
                </div>

                <div class="notion-database">
                    <div class="notion-database-header">
                        <span>Name</span>
                        <span>Platform</span>
                        <span>Status</span>
                        <span>Publish date</span>
                    </div>
                    ${filtered.map(notionRenderContentRow).join("")}
                </div>

                <div class="notion-callout">
                    <span>💡</span>
                    <p>Reminder: quality over quantity. Don't force a post just to fill the calendar.</p>
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   BRAND DEALS
========================================= */

function notionRenderBrands() {
    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">🤝</div>
                <h1 class="notion-page-title">Brand Deals</h1>
                <p class="notion-page-description">partnerships, emails & campaign deadlines.</p>

                <div class="notion-brand-summary">
                    <div><small>Active projects</small><strong>3</strong></div>
                    <div><small>Completed this month</small><strong>1</strong></div>
                    <div><small>January pipeline</small><strong>€3,000</strong></div>
                </div>

                <div class="notion-database">
                    <div class="notion-brand-header">
                        <span>Brand / Project</span>
                        <span>Platform</span>
                        <span>Deadline</span>
                        <span>Payment</span>
                        <span>Status</span>
                    </div>

                    ${NOTION_BRANDS.map(brand => `
                        <div class="notion-brand-row">
                            <div>
                                <strong>${notionEscape(brand.brand)}</strong>
                                <small>${notionEscape(brand.project)}</small>
                            </div>
                            <span>${notionEscape(brand.platform)}</span>
                            <span>${notionEscape(brand.deadline)}</span>
                            <strong>${notionEscape(brand.payment)}</strong>
                            <span class="notion-status ${notionStatusClass(brand.status)}">
                                ${notionEscape(brand.status)}
                            </span>
                        </div>
                    `).join("")}
                </div>

                <div class="notion-callout">
                    <span>✉</span>
                    <p>Daniel is waiting for the final Olive Young campaign assets before the deadline.</p>
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   VIDEO IDEAS
========================================= */

function notionRenderIdeas() {
    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">💡</div>
                <h1 class="notion-page-title">Video Ideas</h1>
                <p class="notion-page-description">random thoughts that might become something.</p>

                <div class="notion-ideas-grid">
                    ${NOTION_IDEAS.map(idea => `
                        <article class="notion-idea-card">
                            <span class="notion-idea-category">${notionEscape(idea.category)}</span>
                            <h3>${notionEscape(idea.title)}</h3>
                            <div>
                                <span>${notionEscape(idea.platform)}</span>
                                <span class="notion-status ${notionStatusClass(idea.status)}">${notionEscape(idea.status)}</span>
                            </div>
                        </article>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   TO-DO LIST
========================================= */

function notionRenderTasks() {
    const filtered = NOTION_TASKS.filter(task => {
        if (notionTaskFilter === "All") return true;
        if (notionTaskFilter === "Completed") return task.done;
        if (notionTaskFilter === "To do") return !task.done;
        return task.category === notionTaskFilter;
    });

    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">☑️</div>
                <h1 class="notion-page-title">To-do List</h1>
                <p class="notion-page-description">one thing at a time.</p>

                <div class="notion-task-filters">
                    ${["All", "To do", "Completed", "Content", "Brand Deals", "Personal", "Finance"].map(filter => `
                        <button class="${notionTaskFilter === filter ? "active" : ""}"
                            data-notion-task-filter="${filter}">
                            ${filter}
                        </button>
                    `).join("")}
                </div>

                <div class="notion-task-table">
                    ${filtered.map(notionRenderTask).join("")}
                    ${filtered.length === 0 ? '<p class="notion-no-results">Nothing here ♡</p>' : ''}
                </div>

                <p class="notion-task-footnote">
                    ${NOTION_TASKS.filter(task => task.done).length} of ${NOTION_TASKS.length} tasks completed.
                </p>
            </div>
        </div>
    `;
}

/* =========================================
   VIDEO SCRIPTS
========================================= */

function notionRenderScripts() {
    if (notionSelectedScript) {
        const script = NOTION_SCRIPTS.find(item => item.id === notionSelectedScript);

        if (script) {
            return `
                <div class="notion-page-content">
                    <div class="notion-page-inner">
                        <button class="notion-back-button" data-notion-script-back>← All scripts</button>
                        <div class="notion-page-emoji">${script.emoji}</div>
                        <h1 class="notion-page-title">${notionEscape(script.title)}</h1>
                        <p class="notion-page-description">${notionEscape(script.subtitle)}</p>
                        <div class="notion-script-paper">
                            <small>${notionEscape(script.updated)}</small>
                            <h2>${notionEscape(script.title)}</h2>
                            <p>${notionEscape(script.preview)}</p>
                            <p class="notion-script-placeholder">Your notes and script continue here...</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">🎬</div>
                <h1 class="notion-page-title">Video Scripts</h1>
                <p class="notion-page-description">rough drafts, ideas & filming notes.</p>

                <div class="notion-script-list">
                    ${NOTION_SCRIPTS.map(script => `
                        <button class="notion-script-card" data-notion-script="${script.id}">
                            <span class="notion-script-emoji">${script.emoji}</span>
                            <span>
                                <strong>${notionEscape(script.title)}</strong>
                                <small>${notionEscape(script.subtitle)}</small>
                                <small>${notionEscape(script.updated)}</small>
                            </span>
                            <span>→</span>
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   SOCIAL MEDIA
========================================= */

function notionRenderSocial() {
    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">📱</div>
                <h1 class="notion-page-title">Social Media</h1>
                <p class="notion-page-description">a little overview of the platforms.</p>

                <div class="notion-social-grid">
                    <article class="notion-social-card">
                        <span>▶ YouTube</span>
                        <strong>248K</strong>
                        <small>Subscribers</small>
                        <p>+4.8% this month</p>
                    </article>
                    <article class="notion-social-card">
                        <span>◎ Instagram</span>
                        <strong>186K</strong>
                        <small>Followers</small>
                        <p>+3.2% this month</p>
                    </article>
                    <article class="notion-social-card">
                        <span>♪ TikTok</span>
                        <strong>421K</strong>
                        <small>Followers</small>
                        <p>+8.1% this month</p>
                    </article>
                    <article class="notion-social-card">
                        <span>♧ Twitch</span>
                        <strong>12.8K</strong>
                        <small>Followers</small>
                        <p>+2.4% this month</p>
                    </article>
                </div>

                <div class="notion-callout">
                    <span>📊</span>
                    <p>These are fictional account statistics for Hisae's workspace.</p>
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   FINANCE TRACKER
========================================= */

function notionRenderFinance() {
    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">💸</div>
                <h1 class="notion-page-title">Finance Tracker</h1>
                <p class="notion-page-description">creator income & monthly expenses.</p>

                <div class="notion-finance-summary">
                    <div>
                        <small>December income</small>
                        <strong>€4,850</strong>
                    </div>
                    <div>
                        <small>Expenses</small>
                        <strong>€1,240</strong>
                    </div>
                    <div>
                        <small>Estimated balance</small>
                        <strong>€3,610</strong>
                    </div>
                </div>

                <h2>Income breakdown</h2>
                <div class="notion-finance-list">
                    <div><span>Brand partnerships</span><strong>€3,350</strong></div>
                    <div><span>YouTube revenue</span><strong>€920</strong></div>
                    <div><span>Twitch subscriptions</span><strong>€380</strong></div>
                    <div><span>Affiliate links</span><strong>€200</strong></div>
                </div>

                <div class="notion-callout">
                    <span>♡</span>
                    <p>Remember to set aside money for taxes and professional expenses.</p>
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   PERSONAL NOTES
========================================= */

function notionRenderNotes() {
    if (notionSelectedNote) {
        const note = NOTION_NOTES.find(item => item.id === notionSelectedNote);

        if (note) {
            return `
                <div class="notion-page-content">
                    <div class="notion-page-inner">
                        <button class="notion-back-button" data-notion-note-back>← All notes</button>
                        <div class="notion-page-emoji">♡</div>
                        <h1 class="notion-page-title">${notionEscape(note.title)}</h1>
                        <p class="notion-page-description">Personal note · ${notionEscape(note.date)}</p>
                        <div class="notion-note-paper">
                            <p>${notionEscape(note.text)}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">♡</div>
                <h1 class="notion-page-title">Personal Notes</h1>
                <p class="notion-page-description">little thoughts, just for me.</p>

                <div class="notion-private-note">
                    <span>🔒</span>
                    <p>Private workspace · Only visible in this fictional account.</p>
                </div>

                <div class="notion-note-grid">
                    ${NOTION_NOTES.map(note => `
                        <button class="notion-note-card" data-notion-note="${note.id}">
                            <strong>${notionEscape(note.title)}</strong>
                            <small>${notionEscape(note.date)}</small>
                            <p>${notionEscape(note.text)}</p>
                        </button>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   SEARCH
========================================= */

function notionRenderSearch() {
    const query = notionSearch.toLowerCase();

    const results = [
        ...NOTION_PAGES.map(page => ({
            title: page.title,
            type: "Page",
            action: page.id
        })),
        ...NOTION_IDEAS.map(idea => ({
            title: idea.title,
            type: "Video idea",
            action: "ideas"
        })),
        ...NOTION_TASKS.map(task => ({
            title: task.title,
            type: "Task",
            action: "tasks"
        }))
    ].filter(item => item.title.toLowerCase().includes(query));

    return `
        <div class="notion-page-content">
            <div class="notion-page-inner">
                <div class="notion-page-emoji">⌕</div>
                <h1 class="notion-page-title">Search results</h1>
                <p class="notion-page-description">Results for "${notionEscape(notionSearch)}"</p>

                <div class="notion-search-results">
                    ${results.length ? results.map(result => `
                        <button data-notion-page="${result.action}">
                            <span>▤</span>
                            <strong>${notionEscape(result.title)}</strong>
                            <small>${notionEscape(result.type)}</small>
                        </button>
                    `).join("") : '<p>No results found.</p>'}
                </div>
            </div>
        </div>
    `;
}

/* =========================================
   PAGE ROUTER
========================================= */

function notionRenderCurrentPage() {
    if (notionSearch.trim()) return notionRenderSearch();

    switch (notionCurrentPage) {
        case "calendar": return notionRenderCalendar();
        case "brands": return notionRenderBrands();
        case "ideas": return notionRenderIdeas();
        case "tasks": return notionRenderTasks();
        case "scripts": return notionRenderScripts();
        case "social": return notionRenderSocial();
        case "finance": return notionRenderFinance();
        case "notes": return notionRenderNotes();
        default: return notionRenderHome();
    }
}

function notionRefresh(container) {
    const app = container.querySelector(".notion-app");
    if (!app) return;

    const sidebar = app.querySelector(".notion-sidebar");
    const topbar = app.querySelector(".notion-topbar");
    const main = app.querySelector(".notion-main");

    if (sidebar) sidebar.outerHTML = notionRenderSidebar();
    if (topbar) topbar.outerHTML = notionRenderTopbar();
    if (main) main.innerHTML = notionRenderCurrentPage();
}

/* =========================================
   MAIN RENDERER
========================================= */

export function renderNotionPage() {
    notionCurrentPage = "home";
    notionSearch = "";
    notionTaskFilter = "All";
    notionContentFilter = "All";
    notionSelectedScript = null;
    notionSelectedNote = null;

    return `
        <div class="notion-app">
            ${notionRenderSidebar()}

            <div class="notion-main-area">
                ${notionRenderTopbar()}
                <main class="notion-main">
                    ${notionRenderCurrentPage()}
                </main>
            </div>
        </div>
    `;
}

/* =========================================
   INTERACTIONS
========================================= */

export function initNotionPage(container) {
    container.addEventListener("click", event => {
        const pageButton = event.target.closest("[data-notion-page]");
        if (pageButton) {
            notionCurrentPage = pageButton.dataset.notionPage;
            notionSearch = "";
            notionSelectedScript = null;
            notionSelectedNote = null;
            notionRefresh(container);
            return;
        }

        const taskFilter = event.target.closest("[data-notion-task-filter]");
        if (taskFilter) {
            notionTaskFilter = taskFilter.dataset.notionTaskFilter;
            notionRefresh(container);
            return;
        }

        const contentFilter = event.target.closest("[data-notion-content-filter]");
        if (contentFilter) {
            notionContentFilter = contentFilter.dataset.notionContentFilter;
            notionRefresh(container);
            return;
        }

        const script = event.target.closest("[data-notion-script]");
        if (script) {
            notionSelectedScript = script.dataset.notionScript;
            notionRefresh(container);
            return;
        }

        if (event.target.closest("[data-notion-script-back]")) {
            notionSelectedScript = null;
            notionRefresh(container);
            return;
        }

        const note = event.target.closest("[data-notion-note]");
        if (note) {
            notionSelectedNote = note.dataset.notionNote;
            notionRefresh(container);
            return;
        }

        if (event.target.closest("[data-notion-note-back]")) {
            notionSelectedNote = null;
            notionRefresh(container);
        }
    });

    container.addEventListener("change", event => {
        const taskCheckbox = event.target.closest("[data-notion-task]");
        if (!taskCheckbox) return;

        const task = NOTION_TASKS.find(item => item.id === taskCheckbox.dataset.notionTask);
        if (task) {
            task.done = taskCheckbox.checked;
            notionRefresh(container);
        }
    });

    container.addEventListener("input", event => {
        if (event.target.id !== "notion-sidebar-search") return;

        notionSearch = event.target.value;
        const main = container.querySelector(".notion-main");
        if (main) main.innerHTML = notionRenderCurrentPage();
    });
}
