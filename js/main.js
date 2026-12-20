
/* =========================================
   HISAE OS
   Main Entry Point
   Version 1.0
========================================= */

// CSS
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

// CORE
import { initDesktop } from "./core/desktop.js";
import { initWindowManager } from "./core/windowManager.js";
import { initWidgetEngine } from "./widgets/widgetEngine.js";

// COMPONENTS
import { initClock } from "./components/clock.js";


/* =========================================
   SYSTEM INITIALIZATION
========================================= */

function initHisaeOS() {

    console.log("♡ Hisae OS is starting...");

    // 1. Core
    initDesktop();

        // 2. Window Manager
    initWindowManager();

    initWidgetEngine();

    // 3Components
    initClock();

    console.log("♡ Hisae OS successfully initialized!");

}

import { getWidgetEngine } from "./widgets/widgetEngine.js";

window.widgetEngine = getWidgetEngine;


/* =========================================
   START SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initHisaeOS();
});

document.addEventListener("hisae:open-app", event => {

    const { appId } = event.detail;

    if (appId === "photos") {
        windowManager.openWindow("photos");
    }

});
