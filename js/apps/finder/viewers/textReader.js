/**
 * HISAE OS — Text Reader
 * Read-only document viewer
 */

export function renderTextReader(item, container, onClose) {
    const content = document.createElement("div");
    content.className = "text-reader";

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

    const paper = document.createElement("article");
    paper.className = "text-reader-paper";

    const documentTitle = document.createElement("h1");
    documentTitle.className = "text-reader-title";
    documentTitle.textContent = item.title || item.name.replace(/\.[^.]+$/, "");

    const documentDate = document.createElement("p");
    documentDate.className = "text-reader-date";
    documentDate.textContent = item.documentDate || item.modified || "";

    const documentBody = document.createElement("div");
    documentBody.className = "text-reader-body";
    documentBody.textContent = item.content || "This document is empty.";

    paper.append(documentTitle, documentDate, documentBody);
    content.append(toolbar, paper);

    container.replaceChildren(content);
    container.hidden = false;
}
