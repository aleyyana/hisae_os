
/* =========================================
   HISAE OS — WINDOW MANAGER
   Version 1.0
========================================= */

import { appRegistry } from "../apps/appRegistry.js";
import { renderFinder } from "../apps/finder/finder.js";
import { renderPhotos } from "../apps/photos/photos.js";
import { renderMusic } from "../apps/music/music.js";
import { renderCalendar } from "../apps/calendar/calendar.js";
import { renderNotes } from "../apps/notes/notes.js";
import { renderMessages } from "../apps/messages/messages.js";
import { renderMail } from "../apps/mail/mail.js";
import { renderDiscord } from "../apps/discord/discord.js";
import { renderTrash } from "../components/trash/trash.js";
import { renderSafari } from "../apps/safari/safari.js";

import {
    renderContacts,
    handleContactsClick,
    handleContactsInput,
    resetContacts
} from "../apps/contacts/contacts.js";

class WindowManager {

    constructor() {

        this.container = document.querySelector("#window-container");
        this.desktop = document.querySelector("#desktop");
        this.windows = new Map();

        this.activeWindow = null;
        this.zIndex = 100;

        this.dragState = null;
        this.resizeState = null;

        if (!this.container || !this.desktop) return;

        this.init();

    }



renderApp(appId, container) {
    const renderers = {
        finder: renderFinder,
        photos: renderPhotos,
        music: renderMusic,
        calendar: renderCalendar,
        notes: renderNotes,
        messages: renderMessages,
        mail: renderMail,
        discord: renderDiscord,
        trash: renderTrash,
        safari: renderSafari,

        // CONTACTS
        contacts: (container) => {
            resetContacts();

            const refresh = () => {
                container.innerHTML = renderContacts();
            };

            refresh();

            container.addEventListener("click", event => {
                handleContactsClick(event, refresh);
            });

            container.addEventListener("input", event => {
                handleContactsInput(container, event, refresh);
            });
        }
    };

    const renderer = renderers[appId];

    if (renderer) {
        renderer(container);
        return;
    }

    const config = appRegistry[appId];

    container.innerHTML = `
        <div class="app-placeholder">
            <div class="placeholder-icon">
                ${this.getPlaceholderIcon(appId)}
            </div>

            <h2>${config.name}</h2>

            <p>Welcome to ${config.name}.</p>

            <span class="placeholder-caption">
                Application interface coming soon ♡
            </span>
        </div>
    `;
}



    /* =====================================
       INITIALIZATION
    ===================================== */

    init() {

        this.desktop.addEventListener(
            "hisae:app-open",
            event => this.openWindow(event.detail.appId)
        );

        this.container.addEventListener(
            "pointerdown",
            event => this.handlePointerDown(event)
        );

        this.container.addEventListener(
            "click",
            event => this.handleWindowClick(event)
        );

        document.addEventListener(
            "pointermove",
            event => this.handlePointerMove(event)
        );

        document.addEventListener(
            "pointerup",
            () => this.handlePointerUp()
        );

        document.addEventListener(
            "pointercancel",
            () => this.handlePointerUp()
        );

    }


    /* =====================================
       OPEN WINDOW
    ===================================== */

    openWindow(appId) {

        const config = appRegistry[appId];

        if (!config) {
            console.warn(`Hisae OS: Unknown app "${appId}"`);
            return;
        }

        // Reuse an already opened window
        const existing = this.windows.get(appId);

        if (existing) {

            if (existing.minimized) {
                this.restoreWindow(appId);
            } else {
                this.focusWindow(appId);
            }

            return;
        }

        const windowElement = this.createWindow(config);

        this.container.appendChild(windowElement);

        const appContent = windowElement.querySelector(".window-content");

        this.renderApp(appId, appContent);

        const offset = (this.windows.size % 6) * 28;

        const desktopRect = this.container.getBoundingClientRect();

        const width = Math.min(config.width, desktopRect.width - 30);
        const height = Math.min(config.height, desktopRect.height - 30);

        const maxLeft = Math.max(0, desktopRect.width - width);
        const maxTop = Math.max(0, desktopRect.height - height);

        const left = Math.min(
            Math.max(0, (desktopRect.width - width) / 2 + offset),
            maxLeft
        );

        const top = Math.min(
            Math.max(0, (desktopRect.height - height) / 2 + offset),
            maxTop
        );

        Object.assign(windowElement.style, {
            width: `${width}px`,
            height: `${height}px`,
            left: `${left}px`,
            top: `${top}px`
        });

        const windowData = {
            id: appId,
            element: windowElement,
            minimized: false,
            maximized: false,
            previousBounds: null
        };

        this.windows.set(appId, windowData);

        this.focusWindow(appId);
        this.updateDock(appId, true);

        windowElement.classList.add("window-opening");

        windowElement.addEventListener(
            "animationend",
            () => windowElement.classList.remove("window-opening"),
            { once: true }
        );

    }


    /* =====================================
       CREATE WINDOW
    ===================================== */

    createWindow(config) {

        const element = document.createElement("section");

        element.className = "app-window";
        element.dataset.window = config.id;

        element.innerHTML = `

            <header class="window-titlebar">

                <div class="window-controls">

                    <button
                        class="window-control close"
                        data-action="close"
                        aria-label="Close window">
                    </button>

                    <button
                        class="window-control minimize"
                        data-action="minimize"
                        aria-label="Minimize window">
                    </button>

                    <button
                        class="window-control maximize"
                        data-action="maximize"
                        aria-label="Maximize window">
                    </button>

                </div>

                <div class="window-title">
                    ${config.name}
                </div>

                <div class="window-toolbar-placeholder"></div>

            </header>


            <div class="window-content" data-app-content="${config.id}">
                <div class="app-loading">Loading...</div>
            </div>


            ${config.resizable ? `
                <div class="resize-handle resize-n" data-resize="n"></div>
                <div class="resize-handle resize-s" data-resize="s"></div>
                <div class="resize-handle resize-e" data-resize="e"></div>
                <div class="resize-handle resize-w" data-resize="w"></div>
                <div class="resize-handle resize-ne" data-resize="ne"></div>
                <div class="resize-handle resize-nw" data-resize="nw"></div>
                <div class="resize-handle resize-se" data-resize="se"></div>
                <div class="resize-handle resize-sw" data-resize="sw"></div>
            ` : ""}

        `;

        return element;

    }


    getPlaceholderIcon(appId) {

        const symbols = {
            finder: "📁",
            photos: "🌸",
            music: "🎧",
            calendar: "📅",
            notes: "📝",
            settings: "⚙️"
        };

        return symbols[appId] || "♡";

    }


    /* =====================================
       FOCUS WINDOW
    ===================================== */

    focusWindow(appId) {

        const data = this.windows.get(appId);

        if (!data || data.minimized) return;

        this.windows.forEach(window => {
            window.element.classList.remove("active");
        });

        data.element.classList.add("active");

        data.element.style.zIndex = ++this.zIndex;

        this.activeWindow = appId;

    }


    /* =====================================
       WINDOW ACTIONS
    ===================================== */

    handleWindowClick(event) {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const windowElement = button.closest(".app-window");

        if (!windowElement) return;

        const appId = windowElement.dataset.window;
        const action = button.dataset.action;

        switch (action) {

            case "close":
                this.closeWindow(appId);
                break;

            case "minimize":
                this.minimizeWindow(appId);
                break;

            case "maximize":
                this.toggleMaximize(appId);
                break;

        }

    }


    closeWindow(appId) {

        const data = this.windows.get(appId);

        if (!data) return;

        data.element.remove();

        this.windows.delete(appId);

        this.updateDock(appId, false);

        if (this.activeWindow === appId) {
            this.activeWindow = null;
        }

        this.focusMostRecentWindow();

    }


    minimizeWindow(appId) {

        const data = this.windows.get(appId);

        if (!data || !appRegistry[appId].minimizable) return;

        data.minimized = true;

        data.element.classList.add("window-minimized");
        data.element.classList.remove("active");

        this.updateDock(appId, true, true);

        if (this.activeWindow === appId) {
            this.activeWindow = null;
        }

        this.focusMostRecentWindow();

    }


    restoreWindow(appId) {

        const data = this.windows.get(appId);

        if (!data) return;

        data.minimized = false;

        data.element.classList.remove("window-minimized");

        this.updateDock(appId, true, false);

        this.focusWindow(appId);

    }


    toggleMaximize(appId) {

        const data = this.windows.get(appId);

        if (!data || !appRegistry[appId].maximizable) return;

        const element = data.element;

        if (!data.maximized) {

            data.previousBounds = {
                left: element.style.left,
                top: element.style.top,
                width: element.style.width,
                height: element.style.height
            };

            data.maximized = true;

            element.classList.add("window-maximized");

            Object.assign(element.style, {
                left: "0px",
                top: "0px",
                width: "100%",
                height: "100%"
            });

        } else {

            data.maximized = false;

            element.classList.remove("window-maximized");

            Object.assign(element.style, data.previousBounds);

        }

        this.focusWindow(appId);

    }


    focusMostRecentWindow() {

        const visibleWindows = [...this.windows.values()]
            .filter(window => !window.minimized)
            .sort((a, b) => {
                return Number(b.element.style.zIndex) -
                       Number(a.element.style.zIndex);
            });

        if (visibleWindows.length) {
            this.focusWindow(visibleWindows[0].id);
        }

    }


    /* =====================================
       POINTER INTERACTIONS
       Mouse + Touch
    ===================================== */

    handlePointerDown(event) {

        const element = event.target.closest(".app-window");

        if (!element) return;

        const appId = element.dataset.window;

        this.focusWindow(appId);

        if (event.button !== 0) return;

        const resizeHandle = event.target.closest("[data-resize]");

        if (resizeHandle) {

            this.startResize(
                event,
                element,
                resizeHandle.dataset.resize
            );

            return;

        }

        const titlebar = event.target.closest(".window-titlebar");

        if (
            titlebar &&
            !event.target.closest("button") &&
            !this.windows.get(appId).maximized
        ) {

            this.startDrag(event, element);

        }

    }


    startDrag(event, element) {

        const rect = element.getBoundingClientRect();

        this.dragState = {
            element,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startLeft: element.offsetLeft,
            startTop: element.offsetTop
        };

        event.preventDefault();

    }


    startResize(event, element, direction) {

        const rect = element.getBoundingClientRect();

        this.resizeState = {
            element,
            pointerId: event.pointerId,
            direction,
            startX: event.clientX,
            startY: event.clientY,
            startLeft: element.offsetLeft,
            startTop: element.offsetTop,
            startWidth: rect.width,
            startHeight: rect.height
        };

        event.preventDefault();

    }


    handlePointerMove(event) {

        if (
            this.dragState &&
            this.dragState.pointerId === event.pointerId
        ) {
            this.moveWindow(event);
        }

        if (
            this.resizeState &&
            this.resizeState.pointerId === event.pointerId
        ) {
            this.resizeWindow(event);
        }

    }


    moveWindow(event) {

        const state = this.dragState;

        const containerRect = this.container.getBoundingClientRect();

        const element = state.element;

        const deltaX = event.clientX - state.startX;
        const deltaY = event.clientY - state.startY;

        const maxLeft = Math.max(
            0,
            containerRect.width - element.offsetWidth
        );

        const maxTop = Math.max(
            0,
            containerRect.height - 38
        );

        const left = Math.max(
            0,
            Math.min(state.startLeft + deltaX, maxLeft)
        );

        const top = Math.max(
            0,
            Math.min(state.startTop + deltaY, maxTop)
        );

        element.style.left = `${left}px`;
        element.style.top = `${top}px`;

    }


    resizeWindow(event) {

        const state = this.resizeState;

        const element = state.element;
        const config = appRegistry[element.dataset.window];

        const containerRect = this.container.getBoundingClientRect();

        const deltaX = event.clientX - state.startX;
        const deltaY = event.clientY - state.startY;

        const minWidth = config.minWidth || 350;
        const minHeight = config.minHeight || 250;

        let left = state.startLeft;
        let top = state.startTop;

        let width = state.startWidth;
        let height = state.startHeight;

        const dir = state.direction;

        if (dir.includes("e")) {
            width = state.startWidth + deltaX;
        }

        if (dir.includes("s")) {
            height = state.startHeight + deltaY;
        }

        if (dir.includes("w")) {
            width = state.startWidth - deltaX;
            left = state.startLeft + deltaX;
        }

        if (dir.includes("n")) {
            height = state.startHeight - deltaY;
            top = state.startTop + deltaY;
        }

        if (width < minWidth) {
            if (dir.includes("w")) {
                left = state.startLeft + state.startWidth - minWidth;
            }
            width = minWidth;
        }

        if (height < minHeight) {
            if (dir.includes("n")) {
                top = state.startTop + state.startHeight - minHeight;
            }
            height = minHeight;
        }

        width = Math.min(width, containerRect.width - left);
        height = Math.min(height, containerRect.height - top);

        left = Math.max(0, left);
        top = Math.max(0, top);

        Object.assign(element.style, {
            left: `${left}px`,
            top: `${top}px`,
            width: `${width}px`,
            height: `${height}px`
        });

    }


    handlePointerUp() {

        this.dragState = null;
        this.resizeState = null;

    }


    /* =====================================
       DOCK STATE
    ===================================== */

    updateDock(appId, isOpen, isMinimized = false) {

        const dockItem = this.desktop.querySelector(
            `.dock-item[data-app="${appId}"]`
        );

        if (!dockItem) return;

        dockItem.classList.toggle("app-open", isOpen);
        dockItem.classList.toggle("app-minimized", isMinimized);

    }

}


/* =========================================
   PUBLIC INITIALIZER
========================================= */

let windowManager;

export function initWindowManager() {

    windowManager = new WindowManager();

    return windowManager;

}
