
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

    discord: `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
            <defs>
                <linearGradient id="discord-bg" x1="10" y1="5" x2="90" y2="100">
                    <stop offset="0%" stop-color="#80515B"/>
                    <stop offset="100%" stop-color="#3C252E"/>
                </linearGradient>

                <linearGradient id="discord-symbol" x1="25" y1="25" x2="75" y2="75">
                    <stop offset="0%" stop-color="#F4E9DC"/>
                    <stop offset="100%" stop-color="#C5A982"/>
                </linearGradient>
            </defs>

            <!-- Background -->
            <rect x="3" y="3" width="94" height="94" rx="25"
                fill="url(#discord-bg)"/>

            <rect x="3.75" y="3.75" width="92.5" height="92.5" rx="24.25"
                stroke="#D8BDA4" stroke-opacity=".35" stroke-width="1.5"/>

            <!-- Discord-inspired symbol -->
            <path
                d="M70.5 27.5C65.5 25.2 60.2 23.6 54.7 22.8L53.4 25.4C48.9 24.7 44.3 24.7 39.8 25.4L38.5 22.8C33 23.6 27.7 25.2 22.7 27.5C13.4 41.3 10.9 54.8 12.2 68.1C18.1 72.5 24.8 75.8 31.9 77.8L35.3 72.2C32.9 71.4 30.6 70.3 28.5 68.9C29.1 68.5 29.7 68.1 30.3 67.7C42.8 73.5 57.2 73.5 69.7 67.7C70.3 68.1 70.9 68.5 71.5 68.9C69.4 70.3 67.1 71.4 64.7 72.2L68.1 77.8C75.2 75.8 81.9 72.5 87.8 68.1C89.3 53.1 85.3 39.7 70.5 27.5Z"
                fill="url(#discord-symbol)"
                stroke="#F4E9DC"
                stroke-width="1.3"
                stroke-linejoin="round"
            />

            <!-- Eyes -->
            <ellipse cx="38" cy="50" rx="5" ry="7" fill="#713E47"/>
            <ellipse cx="62" cy="50" rx="5" ry="7" fill="#713E47"/>

            <!-- Small decorative stars -->
            <path d="M20 17L22 22L27 24L22 26L20 31L18 26L13 24L18 22Z"
                fill="#C5A982"/>

            <path d="M80 68L81.5 72L85.5 73.5L81.5 75L80 79L78.5 75L74.5 73.5L78.5 72Z"
                fill="#C5A982"/>

            <circle cx="78" cy="20" r="2" fill="#E9DDD0"/>
            <circle cx="23" cy="81" r="2" fill="#E9DDD0"/>
        </svg>
    `,


    safari: `
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="safari-bg" x1="10" y1="5" x2="90" y2="95">
                <stop stop-color="#A77B83"/>
                <stop offset="1" stop-color="#563641"/>
            </linearGradient>
            <linearGradient id="safari-compass" x1="30" y1="20" x2="70" y2="80">
                <stop stop-color="#FFF8EF"/>
                <stop offset="1" stop-color="#E4D0C0"/>
            </linearGradient>
        </defs>

        <rect x="4" y="4" width="92" height="92" rx="25" fill="url(#safari-bg)"/>

        <circle cx="50" cy="50" r="31" fill="url(#safari-compass)"/>
        <circle cx="50" cy="50" r="25" stroke="#B99A83" stroke-width="1.5"/>

        <path d="M56 34L65 65L44 55L56 34Z" fill="#80515B"/>
        <path d="M44 55L35 35L56 34L44 55Z" fill="#C68C91"/>
        <path d="M44 55L35 65L65 65L44 55Z" fill="#D5B99E"/>

        <circle cx="50" cy="50" r="3" fill="#80515B"/>
        <path d="M50 14V19M50 81V86M14 50H19M81 50H86"
            stroke="#F7EBDD" stroke-width="2" stroke-linecap="round"/>
    </svg>
    `,



    trash: `
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="trash-bg" x1="10" y1="5" x2="90" y2="100">
                <stop stop-color="#986B73"/>
                <stop offset="1" stop-color="#49303A"/>
            </linearGradient>
            <linearGradient id="trash-bin" x1="30" y1="25" x2="70" y2="85">
                <stop stop-color="#FFF8EF"/>
                <stop offset="1" stop-color="#D9C1AD"/>
            </linearGradient>
        </defs>
        <rect x="4" y="4" width="92" height="92" rx="25" fill="url(#trash-bg)"/>
        <path d="M31 34H69L65 77C64.7 80 62.5 82 59.5 82H40.5C37.5 82 35.3 80 35 77L31 34Z"
            fill="url(#trash-bin)"/>
        <path d="M27 29H73M40 23H60L63 29H37L40 23Z"
            stroke="#FFF8EF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43 43V70M57 43V70"
            stroke="#80515B" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M50 12C55 12 59 16 59 21"
            stroke="#E8D4BD" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M67 15L69 19L73 21L69 23L67 27L65 23L61 21L65 19L67 15Z"
            fill="#F4E4D2"/>
    </svg>
    `,

    contacts: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
        <defs>
            <linearGradient id="contacts-bg" x1="10" y1="5" x2="90" y2="100">
                <stop offset="0%" stop-color="#80515B"/>
                <stop offset="100%" stop-color="#3C252E"/>
            </linearGradient>

            <linearGradient id="contacts-book" x1="20" y1="15" x2="80" y2="90">
                <stop offset="0%" stop-color="#F0DDD0"/>
                <stop offset="100%" stop-color="#C5A982"/>
            </linearGradient>
        </defs>

        <rect x="3" y="3" width="94" height="94" rx="25"
            fill="url(#contacts-bg)"/>

        <rect x="3.75" y="3.75" width="92.5" height="92.5" rx="24.25"
            stroke="#D8BDA4" stroke-opacity=".35" stroke-width="1.5"/>

        <rect x="19" y="19" width="62" height="65" rx="9"
            fill="#A9797D"
            stroke="#E9DDD0" stroke-opacity=".55" stroke-width="1.5"/>

        <rect x="25" y="15" width="53" height="70" rx="8"
            fill="url(#contacts-book)"
            stroke="#F4E9DC" stroke-width="1.5"/>

        <path d="M33 21V79"
            stroke="#A9797D" stroke-opacity=".65" stroke-width="1.5"/>

        <path d="M29 25V75"
            stroke="#F4E9DC" stroke-opacity=".7" stroke-width="1.5"
            stroke-dasharray="3 4"/>

        <circle cx="54" cy="39" r="10" fill="#80515B"/>

        <path
            d="M36 67C36 57.5 43.5 51 54 51C64.5 51 72 57.5 72 67V70H36V67Z"
            fill="#80515B"/>

        <path d="M74 25H84C87 25 89 27 89 30V38H78C76 38 74 36 74 34V25Z"
            fill="#D8BDA4"/>

        <path d="M78 44H89V54H78C75.8 54 74 52.2 74 50V48C74 45.8 75.8 44 78 44Z"
            fill="#B98F91"/>

        <path d="M78 60H89V69C89 72 87 74 84 74H74V65C74 62 76 60 78 60Z"
            fill="#C5A982"/>

        <path
            d="M81.5 27L83 30.2L86.5 30.6L84 33L84.6 36.5L81.5 34.8L78.4 36.5L79 33L76.5 30.6L80 30.2Z"
            fill="#80515B"/>

        <circle cx="81.5" cy="48" r="2.5" fill="#F4E9DC"/>
        <circle cx="85.5" cy="48" r="2.5" fill="#F4E9DC"/>

        <path d="M77.5 54C77.5 51.5 79 50.5 81.5 50.5C84 50.5 85 52 85 54"
            stroke="#F4E9DC" stroke-width="2" stroke-linecap="round"/>

        <path d="M43 85V94L49 90L55 94V85"
            fill="#B98F91"
            stroke="#E9DDD0" stroke-width="1"
            stroke-linejoin="round"/>
    </svg>

    `


};


const applications = [
    { id: "finder", name: "Finder" },
    { id: "photos", name: "Photos" },
    { id: "music", name: "Music" },
    { id: "calendar", name: "Calendar" },
    { id: "notes", name: "Notes" },
    { id: "messages", name: "Messages" },
    { id: "mail", name: "Mail" },
    { id: "discord", name: "Discord" },
    { id: "safari", name: "Safari" },
    { id: "trash", name: "Trash" },
    { id: "contacts", name: "Contacts" }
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
