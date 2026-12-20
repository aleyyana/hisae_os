
/* =========================================
   HISAE OS — PHOTO GALLERY
   Connected to Photos App
========================================= */

import { photos as photoLibrary } from "../apps/photos/photosData.js";


/* =========================================
   GALLERY DATA
========================================= */

function getRecentPhotos() {

    return [...photoLibrary]
        .filter(photo => photo.src)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

}


/* =========================================
   CREATE WIDGET
========================================= */

export function createGalleryWidget() {

    const recentPhotos = getRecentPhotos();

    return `
        <div class="gallery-widget">

            <div class="gallery-grid">

                ${recentPhotos.map((photo, index) => `

                    <button
                        class="gallery-photo"
                        data-photo-index="${index}"
                        aria-label="Open ${photo.caption || photo.name}"
                        type="button"
                    >

                        <img
                            src="${photo.src}"
                            alt="${photo.description || photo.name}"
                            loading="lazy"
                        />

                    </button>

                `).join("")}

            </div>


            <div class="gallery-footer">

                <span>HISAE'S MEMORIES</span>

                <button
                    class="gallery-view-all"
                    type="button"
                    data-action="open-photos"
                >
                    View all ↗
                </button>

            </div>


            <div class="gallery-lightbox" hidden>

                <button
                    class="gallery-lightbox-close"
                    aria-label="Close photo"
                    type="button"
                >
                    ×
                </button>

                <img src="" alt="Selected photo"/>

                <div class="gallery-lightbox-caption"></div>

            </div>

        </div>
    `;

}


/* =========================================
   INITIALIZE WIDGET
========================================= */

export function initGalleryWidget(container) {

    const recentPhotos = getRecentPhotos();

    const lightbox = container.querySelector(".gallery-lightbox");
    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = container.querySelector(".gallery-lightbox-caption");

    let currentPhoto = null;


    /* =====================================
       OPEN LIGHTBOX
    ===================================== */

    container.querySelectorAll(".gallery-photo").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.photoIndex);
            const photo = recentPhotos[index];

            if (!photo) return;

            currentPhoto = photo;

            lightboxImage.src = photo.src;
            lightboxImage.alt = photo.description || photo.name;

            lightboxCaption.textContent =
                photo.caption || photo.name || "";

            lightbox.hidden = false;

        });

    });


    /* =====================================
       CLOSE LIGHTBOX
    ===================================== */

    function close() {

        lightbox.hidden = true;

        lightboxImage.removeAttribute("src");
        lightboxCaption.textContent = "";

        currentPhoto = null;

    }


    lightbox.querySelector(".gallery-lightbox-close")
        .addEventListener("click", close);


    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            close();
        }

    });


    /* =====================================
       OPEN PHOTOS APP
    ===================================== */

    container.querySelector('[data-action="open-photos"]')
        .addEventListener("click", () => {

            close();

            container.dispatchEvent(
                new CustomEvent("hisae:open-app", {
                    bubbles: true,
                    detail: {
                        appId: "photos"
                    }
                })
            );

        });


    /* =====================================
       KEYBOARD
    ===================================== */

    function handleKeyboard(event) {

        if (!container.isConnected) {

            document.removeEventListener("keydown", handleKeyboard);

            return;

        }

        if (event.key === "Escape" && !lightbox.hidden) {
            close();
        }

    }

    document.addEventListener("keydown", handleKeyboard);


    /* =====================================
       CLEANUP
    ===================================== */

    return () => {

        close();

        document.removeEventListener("keydown", handleKeyboard);

    };

}
