
import { finderData } from "../../apps/finder/finderData.js";
import {
    findFileById,
    getFolderContents,
    getBreadcrumbs
} from "../../shared/filesUtils.js";



/* =========================================
   HISAE OS — MOBILE FILES
========================================= */

let currentFolderId = "home";
let activeFileId = null;
let activeTab = "browse";
let navigationHistory = [];

/* =========================================
   HELPERS
========================================= */

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getCurrentFolder() {
    return findFileById(currentFolderId) || finderData.home;
}

function getCurrentFolderName() {
    return getCurrentFolder().name;
}

function getFileIcon(file) {
    if (file.type === "folder") return "folder";
    if (file.category === "image") return "image";

    const icons = {
        txt: "file-text",
        pdf: "file-pdf",
        jpg: "image",
        jpeg: "image",
        png: "image",
        mp3: "music",
        mp4: "video"
    };

    return icons[file.extension] || "file";
}

function getIconMarkup(icon) {
    const icons = {
        folder: "📁",
        image: "🖼",
        "file-text": "📄",
        "file-pdf": "📕",
        music: "🎵",
        video: "🎬",
        file: "📃"
    };

    return icons[icon] || "📃";
}

/* =========================================
   FILE SYSTEM HELPERS
========================================= */

function getAllFiles(node = finderData.home, results = []) {
    if (!node) return results;

    if (node.type === "file") {
        results.push(node);
    }

    node.children?.forEach(child => {
        getAllFiles(child, results);
    });

    return results;
}

function getRecentFiles() {
    return getAllFiles().filter(file => {
        return ["Today", "Yesterday"].includes(file.modified);
    });
}

function getSharedFiles() {
    return getAllFiles().filter(file => file.shared === true);
}

/* =========================================
   FILE ITEM
========================================= */

function renderFileItem(item) {
    const icon = getFileIcon(item);
    const displayName = item.name || item.caption || "Untitled";

    return `
        <button
            class="files-item"
            data-files-item="${escapeHTML(item.id)}"
            data-files-type="${escapeHTML(item.type)}"
        >
            <span class="files-item-icon">
                ${getIconMarkup(icon)}
            </span>

            <span class="files-item-info">
                <strong>${escapeHTML(displayName)}</strong>
                <small>
                    ${escapeHTML(item.modified || item.extension || "File")}
                </small>
            </span>

            <span class="files-item-chevron">›</span>
        </button>
    `;
}

/* =========================================
   BREADCRUMBS
========================================= */

function renderBreadcrumbs() {
    const path = getBreadcrumbs(currentFolderId);

    return path.map((folder, index) => `
        <span class="files-breadcrumb ${index === path.length - 1 ? "active" : ""}">
            ${escapeHTML(folder.name)}
        </span>
        ${index < path.length - 1
            ? '<span class="files-breadcrumb-separator">›</span>'
            : ""}
    `).join("");
}

/* =========================================
   BROWSE TAB
========================================= */

function renderFolderView() {
    const items = getFolderContents(currentFolderId);

    return `
        <div class="files-folder-view">

            <div class="files-folder-heading">
                <div>
                    <span class="files-eyebrow">YOUR FILES</span>
                    <h2>${escapeHTML(getCurrentFolderName())}</h2>
                </div>

                <span class="files-item-count">
                    ${items.length} items
                </span>
            </div>

            <div class="files-breadcrumbs">
                ${renderBreadcrumbs()}
            </div>

            <div class="files-list">
                ${
                    items.length
                        ? items.map(renderFileItem).join("")
                        : renderEmptyState(
                            "This folder is empty.",
                            "Nothing to see here... yet."
                        )
                }
            </div>

        </div>
    `;
}

function renderBrowseTab() {
    return `
        <div class="files-tab-content">

            <div class="files-locations-section">
                <h2>Locations</h2>

                <div class="files-locations">
                    ${finderData.home.children.map(folder => `
                        <button
                            class="files-location"
                            data-files-item="${escapeHTML(folder.id)}"
                            data-files-type="folder"
                        >
                            <span class="files-location-icon">📁</span>
                            <span>${escapeHTML(folder.name)}</span>
                            <span class="files-item-chevron">›</span>
                        </button>
                    `).join("")}
                </div>
            </div>

            ${renderFolderView()}

        </div>
    `;
}

/* =========================================
   RECENTS TAB
========================================= */

function renderRecentsTab() {
    const files = getRecentFiles();

    return `
        <div class="files-tab-content">

            <div class="files-folder-heading">
                <div>
                    <span class="files-eyebrow">YOUR ACTIVITY</span>
                    <h2>Recently opened</h2>
                </div>

                <span class="files-item-count">
                    ${files.length} files
                </span>
            </div>

            <div class="files-list">
                ${
                    files.length
                        ? files.map(renderFileItem).join("")
                        : renderEmptyState(
                            "No recent files.",
                            "Your recent documents will appear here."
                        )
                }
            </div>

        </div>
    `;
}

/* =========================================
   SHARED TAB
========================================= */

function renderSharedTab() {
    const files = getSharedFiles();

    return `
        <div class="files-tab-content">

            <div class="files-folder-heading">
                <div>
                    <span class="files-eyebrow">TOGETHER</span>
                    <h2>Shared with you</h2>
                </div>

                <span class="files-item-count">
                    ${files.length} files
                </span>
            </div>

            <div class="files-list">
                ${
                    files.length
                        ? files.map(renderFileItem).join("")
                        : renderEmptyState(
                            "Nothing shared yet.",
                            "Shared files will appear here."
                        )
                }
            </div>

        </div>
    `;
}

/* =========================================
   EMPTY STATE
========================================= */

function renderEmptyState(title, description) {
    return `
        <div class="files-empty">
            <span>♡</span>
            <p>${escapeHTML(title)}</p>
            <small>${escapeHTML(description)}</small>
        </div>
    `;
}

/* =========================================
   FILE VIEWER
========================================= */

function renderFileViewer() {
    const file = findFileById(activeFileId);

    if (!file) return renderFolderView();

    let content = "";

    if (file.category === "image" && file.src) {
        content = `
            <div class="files-image-preview">
                <img
                    src="${escapeHTML(file.src)}"
                    alt="${escapeHTML(file.alt || file.caption || file.name)}"
                >
                ${
                    file.caption
                        ? `<p>${escapeHTML(file.caption)}</p>`
                        : ""
                }
            </div>
        `;
    } else if (file.content !== undefined) {
        const rawContent = String(file.content ?? "");

        // Detect HTML content
        const containsHTML = /<\/?[a-z][\s\S]*?>/i.test(rawContent);

        // Render HTML or display plain text
        const renderedContent = containsHTML
            ? rawContent
            : escapeHTML(rawContent).replace(/\r?\n/g, "<br>");

        content = `
            <article class="files-text-content">
                ${renderedContent}
            </article>
        `;
    } else {
        content = renderEmptyState(
            "Preview unavailable.",
            "This file cannot be previewed yet."
        );
    }

    return `
        <div class="files-viewer">

            <header class="files-viewer-header">
                <button data-files-action="close-file">
                    ‹ Back
                </button>

                <span>
                    ${escapeHTML(file.name || file.caption || "Untitled")}
                </span>

                <span></span>
            </header>

            <div class="files-viewer-content">
                ${content}
            </div>

            <div class="files-file-details">
                <span>${escapeHTML(file.extension || file.category || "FILE")}</span>
                ${file.size ? `<span>${escapeHTML(file.size)}</span>` : ""}
                ${file.modified ? `<span>${escapeHTML(file.modified)}</span>` : ""}
            </div>

        </div>
    `;
}

/* =========================================
   BOTTOM TAB BAR
========================================= */

function renderTabBar() {
    const tabs = [
        { id: "recents", label: "Recents", icon: "◷" },
        { id: "shared", label: "Shared", icon: "♧" },
        { id: "browse", label: "Browse", icon: "▤" }
    ];

    return `
        <nav class="files-tab-bar">
            ${tabs.map(tab => `
                <button
                    class="files-tab ${activeTab === tab.id ? "active" : ""}"
                    data-files-tab="${tab.id}"
                    aria-label="${tab.label}"
                    aria-current="${activeTab === tab.id ? "page" : "false"}"
                >
                    <span class="files-tab-icon">${tab.icon}</span>
                    <span class="files-tab-label">${tab.label}</span>
                </button>
            `).join("")}
        </nav>
    `;
}

/* =========================================
   MAIN RENDER
========================================= */

export function renderMobileFiles() {
    if (activeFileId) {
        return `
            <section class="mobile-app-screen mobile-files-screen files-viewing-mode">
                ${renderFileViewer()}
                ${renderTabBar()}
            </section>
        `;
    }

    let tabContent = "";

    if (activeTab === "recents") {
        tabContent = renderRecentsTab();
    } else if (activeTab === "shared") {
        tabContent = renderSharedTab();
    } else {
        tabContent = renderBrowseTab();
    }

    return `
        <section class="mobile-app-screen mobile-files-screen">

            <header class="files-header">
                <div>
                    <span class="files-eyebrow">HISAE OS</span>
                    <h1>Files</h1>
                </div>

                <div class="files-avatar">H</div>
            </header>

            ${tabContent}

            ${renderTabBar()}

        </section>
    `;
}

/* =========================================
   NAVIGATION
========================================= */

function openFolder(folderId) {
    const folder = findFileById(folderId);

    if (!folder || folder.type !== "folder") return;

    navigationHistory.push(currentFolderId);
    currentFolderId = folderId;
}

function openFile(fileId) {
    const file = findFileById(fileId);

    if (!file || file.type !== "file") return;

    activeFileId = fileId;
}

function goBack() {
    if (activeFileId) {
        activeFileId = null;
        return;
    }

    if (navigationHistory.length > 0) {
        currentFolderId = navigationHistory.pop();
    } else {
        currentFolderId = "home";
    }
}

/* =========================================
   CLICK HANDLER
========================================= */

export function handleMobileFilesClick(event, refresh) {
    const tabButton = event.target.closest("[data-files-tab]");

    if (tabButton) {
        activeTab = tabButton.dataset.filesTab;
        activeFileId = null;
        currentFolderId = "home";
        navigationHistory = [];

        refresh();
        return true;
    }

    const actionButton = event.target.closest("[data-files-action]");

    if (actionButton) {
        if (actionButton.dataset.filesAction === "close-file") {
            activeFileId = null;
            refresh();
            return true;
        }
    }

    const itemButton = event.target.closest("[data-files-item]");

    if (!itemButton) return false;

    const itemId = itemButton.dataset.filesItem;
    const itemType = itemButton.dataset.filesType;

    if (itemType === "folder") {
        openFolder(itemId);
        refresh();
        return true;
    }

    if (itemType === "file") {
        openFile(itemId);
        refresh();
        return true;
    }

    return false;
}

/* =========================================
   RESET
========================================= */

export function resetMobileFiles() {
    currentFolderId = "home";
    activeFileId = null;
    activeTab = "browse";
    navigationHistory = [];
}
