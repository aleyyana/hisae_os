
/* =========================================
   HISAE OS — WIDGET ENGINE
========================================= */

import { widgetRegistry } from "./widgetRegistry.js";
import { createWidgetElement } from "./widgetFactory.js";
import {
    getWidgetSettings,
    saveWidgetSettings
} from "./widgetStorage.js";

import { initClockWidget } from "./clockWidget.js";
import { initTodoWidget } from "./todoWidget.js";
import { initGalleryWidget } from "./galleryWidget.js";
import { initWeatherWidget } from "./weatherWidget.js";


export class WidgetEngine {

    constructor(container) {

        this.container = container;
        this.widgets = new Map();
        this.settings = getWidgetSettings();

        this.dragState = null;

        this.lifecycle = {
            clock: initClockWidget,
            todo: initTodoWidget,
            gallery: initGalleryWidget,
            weather: initWeatherWidget,
        };

        this.init();

    }


    /* =====================================
       INITIALIZATION
    ===================================== */

    init() {

        this.container.addEventListener(
            "pointerdown",
            event => this.handlePointerDown(event)
        );

        this.container.addEventListener(
            "click",
            event => this.handleClick(event)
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

        Object.keys(widgetRegistry).forEach(id => {

            const saved = this.settings[id];

            if (saved?.visible === false) return;

            this.addWidget(id);

        });

    }



/* =====================================
   ADD WIDGET
===================================== */

addWidget(id) {

    // Retrieve widget configuration
    const config = widgetRegistry[id];

    if (!config || this.widgets.has(id)) return;

    // Retrieve saved settings
    const saved = this.settings[id];

    // Determine widget size
    const size = saved?.size || config.defaultSize || "medium";

    // Create widget element
    const element = createWidgetElement(config, size);

    // Determine widget position
    const position = saved?.position || config.defaultPosition;

    element.style.left = `${position.x}px`;
    element.style.top = `${position.y}px`;

    // Add widget to desktop
    this.container.appendChild(element);

    // Initialize widget content
    const content = element.querySelector(".widget-content");

    const cleanup = this.lifecycle[id]?.(content);

    // Register widget
    this.widgets.set(id, {
        id,
        element,
        cleanup
    });

    // Save settings
    this.savePosition(id);

}



    /* =====================================
       REMOVE WIDGET
    ===================================== */

    removeWidget(id) {

        const widget = this.widgets.get(id);

        if (!widget) return;

        widget.cleanup?.();

        widget.element.remove();

        this.widgets.delete(id);

        this.settings[id] = {
            ...this.settings[id],
            visible: false
        };

        this.saveSettings();

    }


    /* =====================================
       RESTORE WIDGETS
    ===================================== */

    restoreWidgets() {

        Object.keys(widgetRegistry).forEach(id => {
            this.addWidget(id);
        });

    }


    /* =====================================
       DRAG START
    ===================================== */

    handlePointerDown(event) {

        const header = event.target.closest(".widget-header");

        if (!header || event.target.closest("button")) return;

        const element = header.closest(".desktop-widget");

        if (!element) return;

        this.dragState = {
            element,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startLeft: element.offsetLeft,
            startTop: element.offsetTop
        };

        element.classList.add("widget-dragging");

        event.preventDefault();

    }


    /* =====================================
       DRAG MOVE
    ===================================== */

    handlePointerMove(event) {

        if (!this.dragState) return;

        if (event.pointerId !== this.dragState.pointerId) return;

        const state = this.dragState;

        const deltaX = event.clientX - state.startX;
        const deltaY = event.clientY - state.startY;

        const maxLeft = Math.max(
            0,
            this.container.clientWidth - state.element.offsetWidth
        );

        const maxTop = Math.max(
            0,
            this.container.clientHeight - state.element.offsetHeight
        );

        const left = Math.max(
            0,
            Math.min(state.startLeft + deltaX, maxLeft)
        );

        const top = Math.max(
            0,
            Math.min(state.startTop + deltaY, maxTop)
        );

        state.element.style.left = `${left}px`;
        state.element.style.top = `${top}px`;

    }


    /* =====================================
       DRAG END
    ===================================== */

    handlePointerUp() {

        if (!this.dragState) return;

        const id = this.dragState.element.dataset.widget;

        this.dragState.element.classList.remove("widget-dragging");

        this.savePosition(id);

        this.dragState = null;

    }


    /* =====================================
       BUTTON EVENTS
    ===================================== */

handleClick(event) {

    const button = event.target.closest("[data-widget-action]");

    if (!button) return;

    const element = button.closest(".desktop-widget");

    if (!element) return;

    const id = element.dataset.widget;
    const action = button.dataset.widgetAction;

    if (action === "close") {
        this.removeWidget(id);
    }

    if (action === "cycle-size") {

        const config = widgetRegistry[id];

        const sizes = Object.keys(config.sizes || {});

        if (!sizes.length) return;

        const current = element.dataset.size;
        const currentIndex = sizes.indexOf(current);

        const nextSize = sizes[
            (currentIndex + 1) % sizes.length
        ];

        this.setWidgetSize(id, nextSize);

    }

}


    /* =====================================
       SAVE POSITION
    ===================================== */

    savePosition(id) {

        const widget = this.widgets.get(id);

        if (!widget) return;

        this.settings[id] = {
            ...this.settings[id],

            visible: true,

            size: widget.element.dataset.size,

            position: {
                x: widget.element.offsetLeft,
                y: widget.element.offsetTop
            }
        };

        this.saveSettings();

    }


    saveSettings() {

        saveWidgetSettings(this.settings);

    }


    /* =====================================
    WIDGET SIZE SYSTEM
    ===================================== */

    setWidgetSize(id, size) {

        const widget = this.widgets.get(id);
        const config = widgetRegistry[id];

        if (!widget || !config?.sizes?.[size]) return;

        const dimensions = config.sizes[size];

        widget.element.dataset.size = size;

        Object.assign(widget.element.style, {
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`
        });

        const sizeButton = widget.element.querySelector(
            ".widget-size-toggle"
        );

        if (sizeButton) {
            sizeButton.textContent = size.toUpperCase();
        }

        this.settings[id] = {
            ...this.settings[id],
            size,
            visible: true
        };

        this.saveSettings();

    }


}


/* =========================================
   PUBLIC INITIALIZER
========================================= */

let widgetEngine;

export function initWidgetEngine() {

    const container = document.querySelector("#desktop-widgets");

    if (!container) return;

    widgetEngine = new WidgetEngine(container);

    return widgetEngine;

}

export function getWidgetEngine() {
    return widgetEngine;
}
