
import { mailFolders, emails } from "../../apps/mail/mailData.js";

let activeMailFolder = "inbox";
let activeMailId = null;
let mailSearchQuery = "";

function mailEscape(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function mailFormatDate(date, time) {
    const today = new Date().toISOString().slice(0, 10);

    if (date === today) return time;

    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });
}

function mailGetFolderEmails() {
    let list = [...emails];

    if (activeMailFolder === "starred") {
        list = list.filter(email => email.starred);
    } else {
        list = list.filter(email => email.folder === activeMailFolder);
    }

    if (mailSearchQuery.trim()) {
        const query = mailSearchQuery.toLowerCase();

        list = list.filter(email => [
            email.sender,
            email.senderEmail,
            email.subject,
            email.preview,
            email.body
        ].join(" ").toLowerCase().includes(query));
    }

    return list.sort((a, b) =>
        `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)
    );
}

function mailRenderFolderList() {
    const folder = mailFolders.find(item => item.id === activeMailFolder);
    const folderEmails = mailGetFolderEmails();

    const unreadCount = emails.filter(email =>
        email.folder === "inbox" && email.unread
    ).length;

    return `
        <section class="mobile-mail-screen">

            <header class="mobile-mail-topbar">
                <span class="mobile-mail-eyebrow">HISAE'S PERSONAL MAILBOX</span>
                <span class="mobile-mail-decoration">✉</span>
            </header>

            <div class="mobile-mail-heading">
                <div>
                    <h1>${mailEscape(folder?.name || "Mail")}</h1>
                    <p>${folderEmails.length} messages</p>
                </div>
                <span class="mobile-mail-account">HK</span>
            </div>

            <div class="mobile-mail-search">
                <span>⌕</span>
                <input
                    type="search"
                    data-mail-search
                    placeholder="Search emails"
                    value="${mailEscape(mailSearchQuery)}"
                >
            </div>

            <nav class="mobile-mail-folders">
                ${mailFolders.map(item => {
                    const count = item.id === "inbox" ? unreadCount : 0;

                    return `
                        <button
                            class="mobile-mail-folder ${activeMailFolder === item.id ? "active" : ""}"
                            data-mail-folder="${item.id}"
                        >
                            <span class="mobile-mail-folder-icon">${item.icon}</span>
                            <span>${mailEscape(item.name)}</span>
                            ${count ? `<small>${count}</small>` : ""}
                        </button>
                    `;
                }).join("")}
            </nav>

            <div class="mobile-mail-list">
                ${folderEmails.length ? folderEmails.map(email => `
                    <button
                        class="mobile-mail-row ${email.unread ? "unread" : ""}"
                        data-mail-open="${email.id}"
                    >
                        <div class="mobile-mail-avatar">
                            ${mailEscape(email.sender.charAt(0).toUpperCase())}
                        </div>

                        <div class="mobile-mail-row-content">
                            <div class="mobile-mail-row-top">
                                <strong>${mailEscape(email.sender)}</strong>
                                <time>${mailFormatDate(email.date, email.time)}</time>
                            </div>

                            <div class="mobile-mail-row-subject">
                                <span>${mailEscape(email.subject)}</span>
                                ${email.starred ? `<span class="mobile-mail-star">★</span>` : ""}
                            </div>

                            <p>${mailEscape(email.preview)}</p>

                            ${email.attachments.length ? `
                                <span class="mobile-mail-attachment-label">
                                    ↳ ${email.attachments.length} attachment${email.attachments.length > 1 ? "s" : ""}
                                </span>
                            ` : ""}
                        </div>
                    </button>
                `).join("") : `
                    <div class="mobile-mail-empty">
                        <span>♡</span>
                        <strong>No emails here</strong>
                        <p>This folder is currently empty.</p>
                    </div>
                `}
            </div>

            <footer class="mobile-mail-footer">
                <span>♡</span>
                <span>A little space for your letters.</span>
            </footer>

        </section>
    `;
}

function mailRenderAttachment(attachment) {
    const icon = attachment.type === "pdf" ? "PDF"
        : attachment.type === "image" ? "IMG"
        : attachment.type === "zip" ? "ZIP"
        : "FILE";

    return `
        <div class="mobile-mail-attachment">
            <span class="mobile-mail-attachment-icon">${icon}</span>
            <div>
                <strong>${mailEscape(attachment.name)}</strong>
                <small>${mailEscape(attachment.size)}</small>
            </div>
        </div>
    `;
}

function mailRenderDetail(email) {
    if (!email) return mailRenderFolderList();

    const isSent = email.folder === "sent";

    return `
        <section class="mobile-mail-screen mobile-mail-detail">

            <header class="mobile-mail-detail-header">
                <button data-mail-back aria-label="Back to inbox">‹</button>
                <span>${mailEscape(activeMailFolder === "starred" ? "Starred" : "Mail")}</span>
                <button
                    data-mail-star="${email.id}"
                    class="mobile-mail-detail-star ${email.starred ? "active" : ""}"
                    aria-label="Toggle favorite"
                >${email.starred ? "★" : "☆"}</button>
            </header>

            <div class="mobile-mail-detail-content">

                <div class="mobile-mail-subject">
                    <span class="mobile-mail-detail-label">MESSAGE</span>
                    <h1>${mailEscape(email.subject)}</h1>
                    ${email.starred ? `<span class="mobile-mail-favorite-tag">★ Starred</span>` : ""}
                </div>

                <div class="mobile-mail-sender">
                    <div class="mobile-mail-avatar large">
                        ${mailEscape(email.sender.charAt(0).toUpperCase())}
                    </div>

                    <div class="mobile-mail-sender-info">
                        <strong>${mailEscape(email.sender)}</strong>
                        <span>${mailEscape(email.senderEmail)}</span>
                        <small>${isSent ? "To: " : "To: "}${mailEscape(email.recipient)}</small>
                    </div>

                    <time>${mailFormatDate(email.date, email.time)}</time>
                </div>

                <article class="mobile-mail-body">
                    ${email.body}
                </article>

                ${email.attachments.length ? `
                    <div class="mobile-mail-attachments">
                        <h3>Attachments (${email.attachments.length})</h3>
                        ${email.attachments.map(mailRenderAttachment).join("")}
                        <p class="mobile-mail-attachment-note">
                            Attachments are shown for preview only.
                        </p>
                    </div>
                ` : ""}

                <div class="mobile-mail-end">
                    <span>♡</span>
                    <p>End of message</p>
                </div>

            </div>
        </section>
    `;
}

export function renderMobileMail() {
    if (activeMailId) {
        const email = emails.find(item => item.id === activeMailId);
        return mailRenderDetail(email);
    }

    return mailRenderFolderList();
}

export function handleMobileMailClick(event, refresh) {
    const folderButton = event.target.closest("[data-mail-folder]");

    if (folderButton) {
        activeMailFolder = folderButton.dataset.mailFolder;
        activeMailId = null;
        mailSearchQuery = "";
        refresh();
        return true;
    }

    const openButton = event.target.closest("[data-mail-open]");

    if (openButton) {
        activeMailId = openButton.dataset.mailOpen;

        const email = emails.find(item => item.id === activeMailId);

        if (email) {
            email.unread = false;
        }

        refresh();
        return true;
    }

    const backButton = event.target.closest("[data-mail-back]");

    if (backButton) {
        activeMailId = null;
        refresh();
        return true;
    }

    const starButton = event.target.closest("[data-mail-star]");

    if (starButton) {
        const email = emails.find(item =>
            item.id === starButton.dataset.mailStar
        );

        if (email) {
            email.starred = !email.starred;
            refresh();
        }

        return true;
    }

    return false;
}

export function handleMobileMailInput(event, root) {
    if (!event.target.matches("[data-mail-search]")) return;

    const cursorPosition = event.target.selectionStart;
    mailSearchQuery = event.target.value;

    const oldList = root.querySelector(".mobile-mail-list");
    if (!oldList) return;

    const temporary = document.createElement("div");
    temporary.innerHTML = mailRenderFolderList();

    const newList = temporary.querySelector(".mobile-mail-list");

    if (newList) oldList.replaceWith(newList);

    const newInput = root.querySelector("[data-mail-search]");

    if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(cursorPosition, cursorPosition);
    }
}

export function resetMobileMail() {
    activeMailFolder = "inbox";
    activeMailId = null;
    mailSearchQuery = "";
}
