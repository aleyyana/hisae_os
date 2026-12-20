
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


    messages: `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
            <defs>
                <linearGradient id="messages-bg" x1="10" y1="5" x2="90" y2="100">
                    <stop offset="0%" stop-color="#80515B"/>
                    <stop offset="100%" stop-color="#3C252E"/>
                </linearGradient>

                <linearGradient id="messages-bubble" x1="20" y1="20" x2="75" y2="80">
                    <stop offset="0%" stop-color="#F0DDD0"/>
                    <stop offset="100%" stop-color="#C5A982"/>
                </linearGradient>
            </defs>

            <rect x="3" y="3" width="94" height="94" rx="25"
                fill="url(#messages-bg)"/>

            <rect x="3.75" y="3.75" width="92.5" height="92.5" rx="24.25"
                stroke="#D8BDA4" stroke-opacity=".35" stroke-width="1.5"/>

            <path
                d="M56 22H78C83.5 22 88 26.5 88 32V48C88 53.5 83.5 58 78 58H73L65 67V58H56C50.5 58 46 53.5 46 48V32C46 26.5 50.5 22 56 22Z"
                fill="#B98F91"
                stroke="#E9DDD0"
                stroke-opacity=".65"
                stroke-width="1.5"
                stroke-linejoin="round"
            />

            <path
                d="M20 35H57C63.6 35 69 40.4 69 47V64C69 70.6 63.6 76 57 76H40L27 87V76H20C13.4 76 8 70.6 8 64V47C8 40.4 13.4 35 20 35Z"
                fill="url(#messages-bubble)"
                stroke="#F4E9DC"
                stroke-width="1.5"
                stroke-linejoin="round"
            />

            <circle cx="27" cy="56" r="3" fill="#713E47"/>
            <circle cx="39" cy="56" r="3" fill="#713E47"/>
            <circle cx="51" cy="56" r="3" fill="#713E47"/>

            <path
                d="M75 72C75 72 67 67 67 62C67 58 72 56 75 60C78 56 83 58 83 62C83 67 75 72 75 72Z"
                fill="#C5A982"
            />
        </svg>
    `,

    mail: `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
            <defs>
                <linearGradient id="mail-bg" x1="10" y1="5" x2="90" y2="100">
                    <stop offset="0%" stop-color="#80515B"/>
                    <stop offset="100%" stop-color="#3C252E"/>
                </linearGradient>

                <linearGradient id="mail-envelope" x1="20" y1="25" x2="80" y2="80">
                    <stop offset="0%" stop-color="#F4E9DC"/>
                    <stop offset="100%" stop-color="#D8BDA4"/>
                </linearGradient>
            </defs>

            <!-- Background -->
            <rect x="3" y="3" width="94" height="94" rx="25"
                fill="url(#mail-bg)"/>

            <rect x="3.75" y="3.75" width="92.5" height="92.5" rx="24.25"
                stroke="#D8BDA4" stroke-opacity=".35" stroke-width="1.5"/>

            <!-- Envelope shadow -->
            <rect x="17" y="28" width="66" height="47" rx="8"
                fill="#21151B" fill-opacity=".25"/>

            <!-- Envelope -->
            <rect x="16" y="25" width="68" height="49" rx="8"
                fill="url(#mail-envelope)"
                stroke="#F8EEE4"
                stroke-width="1.5"/>

            <!-- Envelope flap -->
            <path d="M18 29L50 53L82 29"
                stroke="#9A6E70"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"/>

            <!-- Lower folds -->
            <path d="M18 70L39 51"
                stroke="#B98F91"
                stroke-width="2"
                stroke-linecap="round"/>

            <path d="M82 70L61 51"
                stroke="#B98F91"
                stroke-width="2"
                stroke-linecap="round"/>

            <!-- Small decorative heart -->
            <path d="M50 17C50 17 44 12 40 16C36 21 44 27 50 31C56 27 64 21 60 16C56 12 50 17 50 17Z"
                fill="#C5A982"/>

            <!-- Champagne detail -->
            <circle cx="78" cy="79" r="3" fill="#C5A982"/>
        </svg>
    `,


};


const applications = [
    { id: "finder", name: "Finder" },
    { id: "photos", name: "Photos" },
    { id: "music", name: "Music" },
    { id: "calendar", name: "Calendar" },
    { id: "notes", name: "Notes" },
    { id: "messages", name: "Messages" },
    { id: "mail", name: "Mail" },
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
