
import { mailFolders, emails } from "./mailData.js";

export function renderMail(container) {
    let activeFolder = "inbox";
    let activeEmailId = null;
    let searchQuery = "";

    const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

    const formatDate = (date) => {
        const today = new Date();
        const parsed = new Date(`${date}T12:00:00`);

        if (
            parsed.getFullYear() === today.getFullYear() &&
            parsed.getMonth() === today.getMonth() &&
            parsed.getDate() === today.getDate()
        ) {
            return "Today";
        }

        return parsed.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });
    };

    const getFolderEmails = () => {
        let result = emails.filter(email => {
            if (activeFolder === "starred") return email.starred;
            return email.folder === activeFolder;
        });

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();

            result = result.filter(email =>
                email.sender.toLowerCase().includes(query) ||
                email.senderEmail.toLowerCase().includes(query) ||
                email.subject.toLowerCase().includes(query) ||
                email.preview.toLowerCase().includes(query) ||
                email.body.toLowerCase().includes(query)
            );
        }

        return result.sort((a, b) =>
            new Date(`${b.date}T${b.time}`) -
            new Date(`${a.date}T${a.time}`)
        );
    };

    const getActiveEmail = () =>
        emails.find(email => email.id === activeEmailId);

    const getFolderCount = (folderId) => {
        if (folderId === "starred") {
            return emails.filter(email => email.starred).length;
        }

        return emails.filter(email => email.folder === folderId).length;
    };

    const renderFolders = () => `
        <div class="mail-sidebar">
            <div class="mail-brand">
                <div class="mail-brand-icon">✉</div>
                <div>
                    <span class="mail-eyebrow">HISAE'S</span>
                    <h2>Mail</h2>
                </div>
            </div>

            <div class="mail-account">
                <div class="mail-account-avatar">H</div>
                <div class="mail-account-info">
                    <strong>Hisae Kitagawa</strong>
                    <span>hisae.kitagawa@gmail.com</span>
                </div>
                <span class="mail-account-status"></span>
            </div>

            <div class="mail-folder-heading">MAILBOXES</div>

            <nav class="mail-folder-list">
                ${mailFolders.map(folder => `
                    <button
                        class="mail-folder ${activeFolder === folder.id ? "active" : ""}"
                        data-folder="${folder.id}"
                    >
                        <span class="mail-folder-icon">${folder.icon}</span>
                        <span>${folder.name}</span>
                        <span class="mail-folder-count">
                            ${folder.id === "inbox"
                                ? emails.filter(email => email.folder === "inbox" && email.unread).length || ""
                                : folder.id === "starred" ? "" : ""}
                        </span>
                    </button>
                `).join("")}
            </nav>

            <div class="mail-sidebar-footer">
                <span class="mail-storage-label">ACCOUNT STORAGE</span>
                <div class="mail-storage-track">
                    <span></span>
                </div>
                <span class="mail-storage-text">2.4 GB of 15 GB used</span>
            </div>
        </div>
    `;

    const renderEmailList = () => {
        const folder = mailFolders.find(item => item.id === activeFolder);
        const folderEmails = getFolderEmails();

        return `
            <section class="mail-list-panel">
                <header class="mail-list-header">
                    <div>
                        <span class="mail-eyebrow">YOUR MAILBOX</span>
                        <h2>${folder?.name || "Inbox"}</h2>
                    </div>
                    <span class="mail-total">${folderEmails.length} messages</span>
                </header>

                <div class="mail-search">
                    <span>⌕</span>
                    <input
                        type="search"
                        class="mail-search-input"
                        placeholder="Search emails..."
                        value="${escapeHTML(searchQuery)}"
                    >
                </div>

                <div class="mail-list">
                    ${folderEmails.length ? folderEmails.map(email => `
                        <button
                            class="mail-item ${activeEmailId === email.id ? "selected" : ""} ${email.unread ? "unread" : ""}"
                            data-email="${email.id}"
                        >
                            <div class="mail-item-top">
                                <span class="mail-item-sender">${escapeHTML(email.sender)}</span>
                                <span class="mail-item-date">${formatDate(email.date)}</span>
                            </div>

                            <div class="mail-item-subject">
                                ${escapeHTML(email.subject)}
                                ${email.starred ? '<span class="mail-item-star">★</span>' : ""}
                            </div>

                            <div class="mail-item-preview">
                                ${escapeHTML(email.preview)}
                            </div>

                            ${email.attachments.length ? `
                                <div class="mail-item-attachment">⌁ ${email.attachments.length} attachment${email.attachments.length > 1 ? "s" : ""}</div>
                            ` : ""}
                        </button>
                    `).join("") : `
                        <div class="mail-empty">
                            <span>✉</span>
                            <strong>No emails here</strong>
                            <p>This mailbox is currently empty.</p>
                        </div>
                    `}
                </div>
            </section>
        `;
    };

    const renderReader = () => {
        const email = getActiveEmail();

        if (!email) {
            return `
                <section class="mail-reader mail-reader-empty">
                    <div class="mail-empty-illustration">✉</div>
                    <h2>Your inbox, your little corner.</h2>
                    <p>Select an email to read it.</p>
                </section>
            `;
        }

        return `
            <section class="mail-reader">
                <header class="mail-reader-toolbar">
                    <span class="mail-eyebrow">MESSAGE DETAILS</span>
                    <span class="mail-reader-date">${formatDate(email.date)} · ${email.time}</span>
                </header>

                <div class="mail-reader-content">
                    <div class="mail-subject-row">
                        <h1>${escapeHTML(email.subject)}</h1>
                        ${email.starred ? '<span class="mail-reader-star">★</span>' : ""}
                    </div>

                    <div class="mail-sender-card">
                        <div class="mail-sender-avatar">
                            ${escapeHTML(email.sender.charAt(0).toUpperCase())}
                        </div>

                        <div class="mail-sender-details">
                            <strong>${escapeHTML(email.sender)}</strong>
                            <span>${escapeHTML(email.senderEmail)}</span>
                            <span class="mail-recipient">To: ${escapeHTML(email.recipient)}</span>
                        </div>
                    </div>

                    <article class="mail-message-body">
                        ${email.body}
                    </article>

                    ${email.attachments.length ? `
                        <div class="mail-attachments">
                            <div class="mail-attachments-heading">
                                <span>ATTACHMENTS</span>
                                <span>${email.attachments.length} files</span>
                            </div>

                            <div class="mail-attachment-list">
                                ${email.attachments.map(file => `
                                    <div class="mail-attachment">
                                        <div class="mail-attachment-icon">${file.type === "image" ? "▧" : file.type === "pdf" ? "PDF" : "ZIP"}</div>
                                        <div>
                                            <strong>${escapeHTML(file.name)}</strong>
                                            <span>${escapeHTML(file.size)}</span>
                                        </div>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                    ` : ""}
                </div>
            </section>
        `;
    };

    const render = () => {
        const currentEmails = getFolderEmails();

        if (!currentEmails.some(email => email.id === activeEmailId)) {
            activeEmailId = null;
        }

        container.innerHTML = `
            <div class="mail-app">
                ${renderFolders()}
                ${renderEmailList()}
                ${renderReader()}
            </div>
        `;
    };

    const handleClick = (event) => {
        const folderButton = event.target.closest("[data-folder]");
        const emailButton = event.target.closest("[data-email]");

        if (folderButton) {
            activeFolder = folderButton.dataset.folder;
            activeEmailId = null;
            render();
            return;
        }

        if (emailButton) {
            activeEmailId = emailButton.dataset.email;
            render();
        }
    };

    const handleInput = (event) => {
        if (event.target.matches(".mail-search-input")) {
            searchQuery = event.target.value;
            const cursorPosition = event.target.selectionStart;
            render();

            const input = container.querySelector(".mail-search-input");
            input?.focus();
            input?.setSelectionRange(cursorPosition, cursorPosition);
        }
    };

    container.addEventListener("click", handleClick);
    container.addEventListener("input", handleInput);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        container.removeEventListener("input", handleInput);
    };
}
