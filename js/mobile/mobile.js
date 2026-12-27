
import {
    renderMobileMessages,
    handleMobileMessagesClick,
    handleMobileMessagesInput,
    resetMobileMessages
} from "./apps/messagesMobile.js";

import {
    renderMobileInstagram,
    handleMobileInstagramClick,
    resetMobileInstagram
} from "./apps/instagram.js";

import {
    renderMobileCalendar,
    handleMobileCalendarClick,
    resetMobileCalendar
} from "./apps/calendarMobile.js";

import {
    renderMobileNotes,
    handleMobileNotesClick,
    handleMobileNotesInput,
    resetMobileNotes
} from "./apps/notesPhone.js";

import {
    renderMobileMail,
    handleMobileMailClick,
    handleMobileMailInput,
    resetMobileMail
} from "./apps/mailMobile.js";

import {
    renderMobileDiscord,
    handleMobileDiscordClick,
    handleMobileDiscordInput,
    handleMobileDiscordSubmit,
    resetMobileDiscord
} from "./apps/discordMobile.js";


import {
    renderMobilePhotos,
    handleMobilePhotosClick,
    handleMobilePhotosInput,
    resetMobilePhotos
} from "./apps/photosMobile.js";


import {
    renderMobileMusic,
    initMobileMusic,
    handleMobileMusicClick,
    handleMobileMusicInput,
    resetMobileMusic
} from "./apps/musicMobile.js";


import {
    renderMobileSafari,
    handleMobileSafariClick,
    handleMobileSafariSubmit,
    handleMobileSafariInput,
    resetMobileSafari
} from "./apps/safariMobile.js";

import {
    renderMobileNetflix,
    handleMobileNetflixClick,
    handleMobileNetflixInput,
    resetMobileNetflix
} from "./apps/netflix.js";

import {
    renderMobileCamera,
    handleMobileCameraClick,
    resetMobileCamera
} from "./apps/camera.js";

import {
    renderMobilePhone,
    handleMobilePhoneClick,
    handleMobilePhoneInput,
    resetMobilePhone
} from "./apps/phone.js";


const MOBILE_APPS = [
    { id: "messages", name: "Messages", icon: "/assets/icons/apps/messages.jpg"},
    { id: "instagram", name: "Instagram", icon: "/assets/icons/apps/instagram.jpg" },
    { id: "camera", name: "Camera", icon: "/assets/icons/apps/camera.jpg"},
    { id: "photos", name: "Photos", icon: "/assets/icons/apps/photos.jpg"},
    { id: "mail", name: "Mail", icon: "/assets/icons/apps/mail.jpg"},
    { id: "netflix", name: "Netflix", icon: "/assets/icons/apps/netflix.jpg"},
    { id: "discord", name: "Discord", icon: "/assets/icons/apps/discord.jpg"},
    { id: "calendar", name: "Calendar", icon: "/assets/icons/apps/calendar.jpg" },
    { id: "notes", name: "Notes", icon: "/assets/icons/apps/notes.jpg"},
    { id: "music", name: "Music", icon: "/assets/icons/apps/music.jpg"},
    { id: "safari", name: "Safari", icon: "/assets/icons/apps/safari.jpg"},
    { id: "phone", name: "phone", icon: "/assets/icons/apps/phone.jpg"},
];

let mobileUnlocked = false;
let activeMobileApp = null;
let mobileClockInterval = null;
let mobileDarkMode = false;

function mobileGetTime() {
    return new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function mobileGetDate() {
    return new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });
}

function mobileRenderLockScreen() {
    return `
        <section class="mobile-lock-screen">

            <div class="mobile-lock-top">
                <span>● Hisae's iPhone</span>
                <span>◉ ◉ ▰</span>
            </div>

            <div class="mobile-lock-content">

                <p class="mobile-lock-date">
                    ${mobileGetDate()}
                </p>

                <h1 class="mobile-lock-clock" data-mobile-clock>
                    ${mobileGetTime()}
                </h1>

                <p class="mobile-lock-caption">
                    a little moment for yourself ♡
                </p>

                <div class="mobile-lock-weather">
                    <span class="weather-icon">☀</span>
                    <div>
                        <strong>18°</strong>
                        <small>Seoul</small>
                    </div>
                </div>

            </div>

            <div class="mobile-notifications">

                <p class="mobile-notification-heading">
                    NOTIFICATIONS
                </p>

                <article class="mobile-notification">
                    <div class="notification-icon instagram-icon">◎</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Instagram</strong>
                            <small>now</small>
                        </div>
                        <p><b>yuna.jpg</b> liked your story.</p>
                    </div>
                </article>

                <article class="mobile-notification">
                    <div class="notification-icon message-icon">♡</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Messages</strong>
                            <small>5 min ago</small>
                        </div>
                        <p><b>Yuna</b> — are we still meeting tomorrow? ♡</p>
                    </div>
                </article>

                <article class="mobile-notification">
                    <div class="notification-icon calendar-icon">31</div>
                    <div class="notification-content">
                        <div class="notification-top">
                            <strong>Calendar</strong>
                            <small>20 min ago</small>
                        </div>
                        <p>Content planning · Tomorrow at 10:00</p>
                    </div>
                </article>

            </div>

            <div class="mobile-lock-bottom">

                <button class="mobile-lock-shortcut"
                    aria-label="Flashlight">⌁</button>

                <button class="mobile-unlock-button"
                    aria-label="Swipe up to unlock">
                    <span class="mobile-unlock-arrow">⌃</span>
                    <span>Swipe up to unlock</span>
                </button>

                <button class="mobile-lock-shortcut"
                    aria-label="Camera">◎</button>

            </div>

        </section>
    `;
}

function mobileRenderAppIcon(app) {
    return `
        <button class="mobile-app-icon" data-mobile-app="${app.id}">
            <span class="mobile-app-picture" style="--app-color: ${app.color}">
                <img src="${app.icon}" alt="${app.name}">
            </span>
            <span class="mobile-app-name">${app.name}</span>
        </button>
    `;
}

function mobileRenderHomeScreen() {
    return `
        <section class="mobile-home-screen">

            <header class="mobile-status-bar">
                <span>${mobileGetTime()}</span>

                <div class="mobile-status-actions">
                    <button
                        class="mobile-theme-toggle"
                        data-mobile-theme-toggle
                        aria-label="Toggle dark mode">
                        ${mobileDarkMode ? "☀" : "☾"}
                    </button>

                    <span>● ◉ ▰</span>
                </div>
            </header>

            <div class="mobile-welcome">
                <p>THURSDAY, YOUR LITTLE WORLD</p>
                <h1>Bonjour, Hisae <span>♡</span></h1>
            </div>

            <div class="mobile-widget-grid">

                <div class="mobile-widget mobile-calendar-widget">
                    <span class="mobile-widget-label">UP NEXT</span>
                    <strong>Content day</strong>
                    <p>Film, edit & create something lovely.</p>
                    <span class="mobile-widget-decoration">✳</span>
                </div>

                <div class="mobile-widget mobile-photo-widget">
                    <div class="mobile-photo-placeholder">♡</div>
                    <span>little memories</span>
                </div>

            </div>

            <div class="mobile-app-grid">
                ${MOBILE_APPS.map(mobileRenderAppIcon).join("")}
            </div>

            <div class="mobile-dock">
                ${["phone", "messages", "safari", "music"].map(id => {
                    const app = MOBILE_APPS.find(item => item.id === id) || {
                        id,
                        name: id,
                        icon: id === "phone" ? "☎" : "✦",
                        color: "#ead6df"
                    };

                    return mobileRenderAppIcon(app);
                }).join("")}
            </div>

        </section>
    `;
}

function mobileRenderAppScreen(appId) {
    const app = MOBILE_APPS.find(item => item.id === appId);

    if (appId === "messages") {
        return renderMobileMessages();
    }

    if (appId === "instagram") {
        return renderMobileInstagram();
    }

    if (appId === "calendar") {
        return renderMobileCalendar();
    }

    if (appId === "notes") {
    return `
        <section class="mobile-app-screen mobile-notes-screen">
            <header class="mobile-app-header">
                <button class="mobile-back-button">‹</button>
                <span>Notes</span>
                <span>···</span>
            </header>
            ${renderMobileNotes()}
        </section>
    `;
    }

    if (appId === "mail") {
    return renderMobileMail();
    }

    if (appId === "discord") {
    return renderMobileDiscord();
    }

    if (appId === "photos") {
    return renderMobilePhotos();
    }

    if (appId === "music") {
    return renderMobileMusic();
    }

    if (appId === "safari") {
    return renderMobileSafari();
    }

    if (appId === "netflix") {
    return renderMobileNetflix();
    }

    if (appId === "camera") {
    return renderMobileCamera();
    }

    if (appId === "phone") {
    return renderMobilePhone();
    }

    return `
        <section class="mobile-app-screen">

            <header class="mobile-app-header">
                <button class="mobile-back-button">‹</button>
                <span>${app ? app.name : appId}</span>
                <span>···</span>
            </header>

            <div class="mobile-app-placeholder">
                <span>${app ? app.icon : "♡"}</span>
                <h2>${app ? app.name : appId}</h2>
                <p>This little space is coming soon.</p>
                <small>made with love, for Hisae ♡</small>
            </div>

        </section>
    `;
}

function mobileRender(container) {
    container.classList.toggle("dark-mode", mobileDarkMode);

    if (activeMobileApp) {
        container.innerHTML = `
            ${mobileRenderAppScreen(activeMobileApp)}

            <button
                class="mobile-home-indicator"
                aria-label="Return to home screen"
                title="Home">
            </button>
        `;
    } else if (mobileUnlocked) {
        container.innerHTML = mobileRenderHomeScreen();
    } else {
        container.innerHTML = mobileRenderLockScreen();
    }
}

export function renderMobile() {
    return `<div class="hisae-mobile" id="hisae-mobile"></div>`;
}

export function initMobile(container) {
    const root = container.querySelector("#hisae-mobile");

    if (!root) return;

    mobileUnlocked = false;
    activeMobileApp = null;

    resetMobileMessages();
    resetMobileInstagram();
    resetMobileCalendar();
    resetMobileNotes();
    resetMobileMail();
    resetMobileDiscord();
    resetMobilePhotos();
    resetMobileNetflix();
    resetMobileCamera();
    resetMobilePhone();


    const refresh = () => {
        mobileRender(root);

        if (activeMobileApp === "music") {
            initMobileMusic(root);
        }
    };

    root.addEventListener("click", event => {

        // Dark mode
        if (event.target.closest("[data-mobile-theme-toggle]")) {
            mobileDarkMode = !mobileDarkMode;
            refresh();
            return;
        }

        // Unlock
        if (event.target.closest(".mobile-unlock-button")) {
            mobileUnlocked = true;
            refresh();
            return;
        }

        // Messages interactions
        if (
            activeMobileApp === "messages" &&
            handleMobileMessagesClick(event, refresh)
        ) {
            return;
        }

        // Instagram interactions
        if (
            activeMobileApp === "instagram" &&
            handleMobileInstagramClick(event, refresh)
        ) {
            return;
        }

        if (activeMobileApp === "calendar" && 
            handleMobileCalendarClick(event, refresh)) return;

        if (
            activeMobileApp === "notes" &&
            handleMobileNotesClick(event, root, refresh)
        ) return;    

        if (
            activeMobileApp === "photos" &&
             handleMobilePhotosClick(event, refresh)
        ) return;

        if (
            activeMobileApp === "music" &&
            handleMobileMusicClick(event, refresh)
        ) return; 

        if (
            activeMobileApp === "safari" &&
            handleMobileSafariClick(event, refresh)
        ) return;

        if (
            activeMobileApp === "netflix" &&
            handleMobileNetflixClick(event, refresh)
        ) return;

    if (
        activeMobileApp === "camera" &&
        handleMobileCameraClick(event)
        ) return;

        // Open an application
        const appButton = event.target.closest("[data-mobile-app]");

        if (appButton) {
            activeMobileApp = appButton.dataset.mobileApp;

            resetMobileMessages();
            resetMobileInstagram();

            refresh();
            return;
        }

        // Home indicator
        if (event.target.closest(".mobile-home-indicator")) {
            activeMobileApp = null;

            resetMobileMessages();
            resetMobileInstagram();

            refresh();
            return;
        }

        if (
            activeMobileApp === "mail" &&
            handleMobileMailClick(event, refresh)
        ) return;

        // Back navigation
        if (event.target.closest(".mobile-back-button")) {
            activeMobileApp = null;

            resetMobileMessages();
            resetMobileInstagram();

            refresh();
        }

        if (
            activeMobileApp === "discord" &&
            handleMobileDiscordClick(event, refresh)
        ) return;

        if (
            activeMobileApp === "phone" &&
            handleMobilePhoneClick(event, refresh)
        ) return;

    });

    // Search input
    root.addEventListener("input", event => {
        if (activeMobileApp === "messages") {
            handleMobileMessagesInput(root, event);
        }

        if (activeMobileApp === "notes") {
            handleMobileNotesInput(event, root);
        }

        if (activeMobileApp === "mail") {
            handleMobileMailInput(event, root);
        }

        if (activeMobileApp === "discord") {
            handleMobileDiscordInput(event, root);
        }

        if (activeMobileApp === "photos") {
            handleMobilePhotosInput(event, root);
        }

        if (activeMobileApp === "music") {
            handleMobileMusicInput(event);
        }
        if (activeMobileApp === "safari") {
            handleMobileSafariInput(event);
        }
        if (activeMobileApp === "netflix") {
            handleMobileNetflixInput(event);
        }

        if (activeMobileApp === "phone") {
            handleMobilePhoneInput(event);
        }
    });

    root.addEventListener("submit", (event) => {
        if (
            activeMobileApp === "discord" &&
            handleMobileDiscordSubmit(event, refresh)
        ) return;

            if (
            activeMobileApp === "safari" &&
            handleMobileSafariSubmit(event, refresh)
        ) return;
    });

    refresh();

    mobileInitSwipe(root, refresh);
    mobileInitHomeGesture(root, refresh);

    if (mobileClockInterval) {
        clearInterval(mobileClockInterval);
    }

    mobileClockInterval = setInterval(() => {
        const clock = root.querySelector("[data-mobile-clock]");

        if (clock) {
            clock.textContent = mobileGetTime();
        }

        const homeClock = root.querySelector(".mobile-status-bar > span");

        if (homeClock) {
            homeClock.textContent = mobileGetTime();
        }

    }, 1000);
}

function mobileInitSwipe(root, refresh) {
    let startY = 0;
    let currentY = 0;
    let tracking = false;

    root.addEventListener("touchstart", event => {
        if (mobileUnlocked) return;

        startY = event.touches[0].clientY;
        currentY = startY;
        tracking = true;

    }, { passive: true });

    root.addEventListener("touchmove", event => {
        if (!tracking || mobileUnlocked) return;

        currentY = event.touches[0].clientY;

        if (startY - currentY > 0) {
            const screen = root.querySelector(".mobile-lock-screen");

            if (screen) {
                const distance = Math.min(startY - currentY, 180);

                screen.style.transform = `translateY(-${distance}px)`;
                screen.style.opacity = 1 - distance / 450;
            }
        }

    }, { passive: true });

    root.addEventListener("touchend", () => {
        if (!tracking || mobileUnlocked) return;

        tracking = false;

        if (startY - currentY > 100) {
            mobileUnlocked = true;
            refresh();
        } else {
            const screen = root.querySelector(".mobile-lock-screen");

            if (screen) {
                screen.style.transition = "transform .3s ease, opacity .3s ease";
                screen.style.transform = "";
                screen.style.opacity = "";
            }
        }

    });
}

function mobileInitHomeGesture(root, refresh) {
    let startY = 0;
    let tracking = false;

    root.addEventListener("touchstart", event => {
        if (!activeMobileApp) return;

        const touch = event.touches[0];

        if (touch.clientY >= window.innerHeight - 110) {
            startY = touch.clientY;
            tracking = true;
        }

    }, { passive: true });

    root.addEventListener("touchend", event => {
        if (!tracking) return;

        tracking = false;

        const endY = event.changedTouches[0].clientY;
        const distance = startY - endY;

        if (distance > 70) {
            activeMobileApp = null;

            resetMobileMessages();
            resetMobileInstagram();

            refresh();
        }

    }, { passive: true });
}
