
/**
 * HISAE OS — Text Reader
 * HTML document viewer
 */

export function renderTextReader(item, container, onClose) {
    const content = document.createElement("div");
    content.className = "text-reader";

    // TOOLBAR
    const toolbar = document.createElement("div");
    toolbar.className = "viewer-toolbar";

    const closeButton = document.createElement("button");
    closeButton.className = "viewer-close";
    closeButton.type = "button";
    closeButton.textContent = "← Back";
    closeButton.addEventListener("click", onClose);

    const fileInfo = document.createElement("div");
    fileInfo.className = "viewer-file-info";

    const fileName = document.createElement("span");
    fileName.className = "viewer-file-name";
    fileName.textContent = item.name;

    const fileDate = document.createElement("span");
    fileDate.className = "viewer-file-date";
    fileDate.textContent = item.modified || "";

    fileInfo.append(fileName, fileDate);
    toolbar.append(closeButton, fileInfo);

    // DOCUMENT PAPER
    const paper = document.createElement("article");
    paper.className = "text-reader-paper";

    const documentTitle = document.createElement("h1");
    documentTitle.className = "text-reader-title";
    documentTitle.textContent =
        item.title || item.name.replace(/\.[^.]+$/, "");

    const documentDate = document.createElement("p");
    documentDate.className = "text-reader-date";
    documentDate.textContent =
        item.documentDate || item.modified || "";

    // DOCUMENT CONTENT
    const documentBody = document.createElement("div");
    documentBody.className = "text-reader-body";

    const fileContent = item.content?.trim();

    if (fileContent) {
        // Interpret HTML tags inside finderData.js
        documentBody.innerHTML = fileContent;
    } else {
        documentBody.textContent = "This document is empty.";
    }

    // ASSEMBLE
    paper.append(
        documentTitle,
        documentDate,
        documentBody
    );

    content.append(toolbar, paper);

    container.replaceChildren(content);
    container.hidden = false;
}
