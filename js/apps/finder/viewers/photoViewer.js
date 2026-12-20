/**
 * HISAE OS — Photo Viewer
 * Read-only image viewer
 */

export function renderPhotoViewer(item, images, container, onClose) {
    let currentIndex = images.findIndex(image => image.id === item.id);

    if (currentIndex < 0) currentIndex = 0;

    let zoomed = false;

    const content = document.createElement("div");
    content.className = "photo-viewer";

    const toolbar = document.createElement("div");
    toolbar.className = "viewer-toolbar photo-viewer-toolbar";

    const closeButton = document.createElement("button");
    closeButton.className = "viewer-close";
    closeButton.type = "button";
    closeButton.textContent = "← Back";
    closeButton.addEventListener("click", onClose);

    const fileName = document.createElement("span");
    fileName.className = "viewer-file-name";

    const zoomButton = document.createElement("button");
    zoomButton.className = "viewer-tool-button";
    zoomButton.type = "button";
    zoomButton.textContent = "＋ Zoom";

    toolbar.append(closeButton, fileName, zoomButton);

    const stage = document.createElement("div");
    stage.className = "photo-viewer-stage";

    const image = document.createElement("img");
    image.className = "photo-viewer-image";
    image.alt = "";

    const previousButton = document.createElement("button");
    previousButton.className = "photo-nav photo-nav-previous";
    previousButton.type = "button";
    previousButton.textContent = "‹";
    previousButton.setAttribute("aria-label", "Previous photo");

    const nextButton = document.createElement("button");
    nextButton.className = "photo-nav photo-nav-next";
    nextButton.type = "button";
    nextButton.textContent = "›";
    nextButton.setAttribute("aria-label", "Next photo");

    stage.append(image, previousButton, nextButton);

    const footer = document.createElement("div");
    footer.className = "photo-viewer-footer";

    const caption = document.createElement("span");
    caption.className = "photo-viewer-caption";

    const counter = document.createElement("span");
    counter.className = "photo-viewer-counter";

    footer.append(caption, counter);
    content.append(toolbar, stage, footer);

    function updateImage() {
        const current = images[currentIndex];

        image.src = current.src;
        image.alt = current.alt || current.name;
        fileName.textContent = current.name;
        caption.textContent = current.caption || current.name;
        counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

        image.classList.remove("is-zoomed");
        zoomed = false;
        zoomButton.textContent = "＋ Zoom";

        previousButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex === images.length - 1;
    }

    previousButton.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateImage();
        }
    });

    nextButton.addEventListener("click", () => {
        if (currentIndex < images.length - 1) {
            currentIndex++;
            updateImage();
        }
    });

    zoomButton.addEventListener("click", () => {
        zoomed = !zoomed;
        image.classList.toggle("is-zoomed", zoomed);
        zoomButton.textContent = zoomed ? "－ Zoom" : "＋ Zoom";
    });

    container.replaceChildren(content);
    container.hidden = false;

    updateImage();
}
