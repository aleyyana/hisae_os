
/* =========================================
   HISAE OS
   Main Entry Point
   Version 1.1 — Desktop + Mobile
========================================= */

// CSS — GLOBAL
import "../css/themes.css";
import "../css/main.css";
import "../css/desktop.css";
import "../css/windows.css";
import "../css/widgets.css";
import "../css/finder.css";
import "../css/viewers.css";
import "../css/photos.css";
import "../css/music.css";
import "../css/calendar.css";
import "../css/notes.css";
import "../css/messages.css";
import "../css/mail.css";
import "../css/discord.css";
import "../css/trash.css";
import "../css/safari.css";
import "../css/mobile.css";
import "../css/filesPhone.css"
import "../css/contacts.css";

// MOBILE
import { renderMobile, initMobile } from "./mobile/mobile.js";

// CORE
import { initDesktop } from "./core/desktop.js";
import { initWindowManager } from "./core/windowManager.js";
import { initWidgetEngine, getWidgetEngine } from "./widgets/widgetEngine.js";
import { initNotifications } from "./core/notifications.js";
import { initBatteryNotifications } from "./core/notifications.js";

// COMPONENTS
import { initClock } from "./components/clock.js";


/* =========================================
   DEVICE DETECTION
========================================= */

function isMobileDevice() {
    const screenWidth = window.innerWidth;
    const userAgent = navigator.userAgent;

    const isMobile =
        window.matchMedia("(max-width: 768px)").matches ||
        /Android|iPhone|iPad|iPod/i.test(userAgent);

    console.log("📱 Device detection:", {
        width: screenWidth,
        userAgent: userAgent,
        isMobile: isMobile
    });

    return isMobile;
}


/* =========================================
   DESKTOP INITIALIZATION
========================================= */

function initHisaeOS() {

    console.log("♡ Hisae OS is starting...");

    initDesktop();
    initWindowManager();
    initWidgetEngine();
    initClock();
    initNotifications();
    initBatteryNotifications();

    console.log("♡ Hisae OS successfully initialized!");

}


/* =========================================
   MOBILE INITIALIZATION
========================================= */

function initHisaeMobile() {

    console.log("♡ Starting mobile interface...");

    document.body.classList.add("mobile-mode");

    // Create the mobile 
    document.body.insertAdjacentHTML(
        "beforeend",
        renderMobile()
    );

    const mobileContainer = document.querySelector(".hisae-mobile");

    if (mobileContainer) {
        initMobile(document.body);
        initNotifications();
    }

    console.log("♡ Hisae Mobile successfully initialized!");

}


/* =========================================
   GLOBAL WIDGET ENGINE
========================================= */

window.widgetEngine = getWidgetEngine;


/* =========================================
   SYSTEM START
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("♡ DOM loaded");
    console.log("Screen width:", window.innerWidth);
    console.log("Mobile query:", window.matchMedia("(max-width: 768px)").matches);

    if (window.matchMedia("(max-width: 768px)").matches) {
        console.log("♡ MOBILE MODE");
        initHisaeMobile();
    } else {
        console.log("♡ DESKTOP MODE");
        initHisaeOS();
    }

});


/* =========================================
   DESKTOP APP EVENTS
========================================= */

document.addEventListener("hisae:open-app", event => {

    if (isMobileDevice()) return;

    const { appId } = event.detail;

    if (appId === "photos") {
        window.windowManager?.openWindow("photos");
    }

    if (appId === "contacts") {
        window.windowManager?.openWindow("contacts");
    }

});
