
/* =========================================
   HISAE OS — PHOTO GALLERY
========================================= */

const photos = [
    {
        src: "/assets/photos/hisae_1.jpg",
        alt: "Hisae portrait"
    },
    {
        src: "/assets/photos/hisae_2.jpg",
        alt: "Hisae memories"
    },
    {
        src: "/assets/photos/hisae_3.jpg",
        alt: "Hisae daily life"
    },
    {
        src: "/assets/photos/hisae_4.jpg",
        alt: "Hisae daily life"
    },
    {
        src: "/assets/photos/hisae_5.jpg",
        alt: "Hisae daily life"
    },
];

export function createGalleryWidget() {

    return `
        <div class="gallery-widget">

            <div class="gallery-grid">

                ${photos.map((photo, index) => `
                    <button
                        class="gallery-photo"
                        data-photo-index="${index}"
                        aria-label="Open photo ${index + 1}"
                    >
                        <img
                            src="${photo.src}"
                            alt="${photo.alt}"
                            loading="lazy"
                        />
                    </button>
                `).join("")}

            </div>

            <div class="gallery-footer">
                <span>HISAE'S MEMORIES</span>
                <span>♡ 03</span>
            </div>

            <div class="gallery-lightbox" hidden>
                <button
                    class="gallery-lightbox-close"
                    aria-label="Close photo"
                >×</button>

                <img src="" alt="Selected photo"/>
            </div>

        </div>
    `;
}

export function initGalleryWidget(container) {

    const lightbox = container.querySelector(".gallery-lightbox");
    const lightboxImage = lightbox.querySelector("img");

    container.querySelectorAll(".gallery-photo").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.photoIndex);

            lightboxImage.src = photos[index].src;
            lightboxImage.alt = photos[index].alt;

            lightbox.hidden = false;

        });

    });

    function close() {
        lightbox.hidden = true;
        lightboxImage.removeAttribute("src");
    }

    lightbox.querySelector(".gallery-lightbox-close")
        .addEventListener("click", close);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) close();
    });

    return close;

}
