
/* =========================================
   HISAE OS — DESKTOP
   Desktop Interface Builder
========================================= */

const icons = {
    apple: `
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 12.04c-.02-2.1 1.72-3.1 1.8-3.15a3.87 3.87 0 0 0-3.05-1.65c-1.28-.14-2.53.77-3.18.77-.67 0-1.68-.76-2.76-.74a4.06 4.06 0 0 0-3.42 2.08c-1.48 2.56-.38 6.32 1.04 8.38.7 1.01 1.52 2.14 2.59 2.1 1.05-.04 1.44-.67 2.71-.67 1.26 0 1.63.67 2.72.65 1.13-.02 1.84-1.02 2.52-2.04a8.6 8.6 0 0 0 1.15-2.37 3.68 3.68 0 0 1-2.12-3.36ZM14.96 5.88a3.7 3.7 0 0 0 .85-2.67 3.76 3.76 0 0 0-2.44 1.26 3.52 3.52 0 0 0-.88 2.57 3.13 3.13 0 0 0 2.47-1.16Z"/>
        </svg>
    `,

    finder: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="5" y="9" width="38" height="31"
                rx="5" fill="#733438"/>
            <path d="M5 15V12a3 3 0 0 1 3-3h11l5 5h16a3 3 0 0 1 3 3v23"
                fill="#A16462" stroke="#D5BCB5" stroke-width="1.5"/>
            <path d="M24 15v20" stroke="#D5BCB5"
                stroke-width="1.5" opacity=".8"/>
            <path d="M15 24h.5M33 24h.5"
                stroke="#F4EAE4" stroke-width="3"
                stroke-linecap="round"/>
            <path d="M15 30q4 5 8 0M26 30q4 5 8 0"
                stroke="#F4EAE4" stroke-width="1.6"
                stroke-linecap="round"/>
        </svg>
    `,

    photos: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="4" y="4" width="40" height="40"
                rx="12" fill="#45171B"/>
            <g fill="#D5BCB5">
                <ellipse cx="24" cy="15" rx="5" ry="8"/>
                <ellipse cx="24" cy="33" rx="5" ry="8"/>
                <ellipse cx="15" cy="24" rx="8" ry="5"/>
                <ellipse cx="33" cy="24" rx="8" ry="5"/>
            </g>
            <circle cx="24" cy="24" r="4" fill="#A16462"/>
        </svg>
    `,

    music: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="4" y="4" width="40" height="40"
                rx="12" fill="#733438"/>
            <path d="M29 12v20a5 5 0 1 1-3-4.58V17l-10 2v16a5 5 0 1 1-3-4.58V16z"
                fill="#D5BCB5"/>
            <path d="M16 19l10-2"
                stroke="#A16462" stroke-width="1.5"/>
        </svg>
    `,

    calendar: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="5" y="8" width="38" height="35"
                rx="7" fill="#D5BCB5"/>
            <path d="M5 16h38"
                stroke="#A16462" stroke-width="3"/>
            <path d="M15 5v8M33 5v8"
                stroke="#F4EAE4" stroke-width="3"
                stroke-linecap="round"/>
            <text x="24" y="34" text-anchor="middle"
                font-size="17" font-weight="700"
                fill="#45171B">13</text>
        </svg>
    `,

    notes: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="6" y="4" width="36" height="40"
                rx="6" fill="#D5BCB5"/>
            <path d="M6 15h36"
                stroke="#A16462" stroke-width="3"/>
            <path d="M14 23h20M14 29h20M14 35h13"
                stroke="#733438" stroke-width="2"
                stroke-linecap="round"/>
        </svg>
    `,

    settings: `
        <svg viewBox="0 0 48 48" fill="none">
            <rect x="4" y="4" width="40" height="40"
                rx="12" fill="#45171B"/>
            <circle cx="24" cy="24" r="12"
                stroke="#D5BCB5" stroke-width="3"/>
            <circle cx="24" cy="24" r="5"
                fill="#A16462"/>
            <path d="M24 7v5M24 36v5M7 24h5M36 24h5
                     M12 12l4 4M32 32l4 4
                     M36 12l-4 4M16 32l-4 4"
                stroke="#D5BCB5" stroke-width="3"
                stroke-linecap="round"/>
        </svg>
    `

};


const applications = [
    { id: "finder", name: "Finder" },
    { id: "photos", name: "Photos" },
    { id: "music", name: "Music" },
    { id: "calendar", name: "Calendar" },
    { id: "notes", name: "Notes" },
    { id: "settings", name: "Settings" }
];


function createAppIcon(app, className = "") {
    return `
        <button
            class="${className}"
            data-app="${app.id}"
            aria-label="${app.name}"
            title="${app.name}"
        >
            <span class="app-icon-art">
                ${icons[app.id]}
            </span>
            <span class="app-icon-label">${app.name}</span>
        </button>
    `;
}


export function initDesktop() {

    const desktop = document.querySelector("#desktop");

    if (!desktop) return;

    desktop.innerHTML = `

        <!-- MENU BAR -->
        <header class="menu-bar">

            <div class="menu-left">

                <button class="apple-menu" aria-label="Hisae OS menu">
                    ${icons.apple}
                </button>

                <span class="os-name">Hisae OS</span>

                <nav class="menu-items">
                    <button>Finder</button>
                    <button>File</button>
                    <button>Edit</button>
                    <button>View</button>
                    <button>Window</button>
                    <button>Help</button>
                </nav>

            </div>

            <div class="menu-right">
                <span class="status-item">♡</span>
                <span class="status-item">⌁</span>
                <span class="status-item">◒</span>
                <button
                    class="widget-restore-toggle"
                    type="button"
                    data-widget-restore-toggle
                    aria-haspopup="true"
                    aria-expanded="false"
                    aria-controls="widget-restore-menu">
                    Widgets
                </button>
                <div id="desktop-clock"></div>
            </div>

        </header>

        <div
            class="widget-restore-menu"
            id="widget-restore-menu"
            data-widget-restore-menu
            role="group"
            aria-label="Restore closed widgets"
            hidden>
            <p class="widget-restore-heading">CLOSED WIDGETS</p>
            <div
                class="widget-restore-list"
                data-widget-restore-list
                aria-live="polite">
            </div>
        </div>


        <!-- DESKTOP AREA -->
        <section class="desktop-area">

            <!-- WALLPAPER DECORATION -->
            <div class="wallpaper-decoration decoration-one"></div>
            <div class="wallpaper-decoration decoration-two"></div>
            <div class="wallpaper-decoration decoration-three"></div>


            <!-- WELCOME MESSAGE -->
            <div class="desktop-welcome">

                <span class="welcome-eyebrow">
                    YOUR LITTLE DIGITAL SPACE
                </span>

                <h1>Hi, Hisae<span>♡</span></h1>

                <p>
                    Make today a little more lovely.
                </p>

            </div>


            <!-- DESKTOP WIDGETS -->
            <section
                class="desktop-widgets"
                id="desktop-widgets"
                aria-label="Desktop widgets">
            </section>


            <!-- DESKTOP APPLICATIONS -->
            <section
                class="desktop-icons"
                aria-label="Desktop applications">

                ${applications
                    .filter(app => ["finder", "photos", "music", "notes"].includes(app.id))
                    .map(app => createAppIcon(app, "desktop-icon"))
                    .join("")}

            </section>


            <!-- WINDOW CONTAINER -->
            <div id="window-container"></div>


            <!-- DOCK -->
            <footer class="dock-container">

                <div class="dock" id="dock">

                    ${applications.map(app =>
                        createAppIcon(app, "dock-item")
                    ).join("")}

                    <span class="dock-divider"></span>

                    <button class="dock-item dock-trash"
                            aria-label="Trash">
                        <span class="trash-icon">♧</span>
                        <span class="app-icon-label">Trash</span>
                    </button>

                </div>

            </footer>

        </section>

    `;


    // APP INTERACTIONS
    const appButtons = desktop.querySelectorAll("[data-app]");

    appButtons.forEach(button => {

        button.addEventListener("click", () => {

            const appId = button.dataset.app;

            if (button.classList.contains("desktop-icon")) {

                desktop.querySelectorAll(".desktop-icon")
                    .forEach(icon => icon.classList.remove("selected"));

                button.classList.add("selected");

            }

            // Event for the future Window Manager
            desktop.dispatchEvent(
                new CustomEvent("hisae:app-open", {
                    bubbles: true,
                    detail: { appId }
                })
            );

        });

    });


    // DESKTOP BACKGROUND DESELECTION
    desktop.addEventListener("click", event => {

        if (
            event.target.closest(".desktop-icon") ||
            event.target.closest(".dock") ||
            event.target.closest(".menu-bar")
        ) return;

        desktop.querySelectorAll(".desktop-icon")
            .forEach(icon => icon.classList.remove("selected"));

    });

}
