
import { createClockWidget } from "./clockWidget.js";
import { createCalendarWidget } from "./calendarWidget.js";
import {
    createMusicWidget,
    initMusicWidget
} from "./musicWidget.js";
import { createNotesWidget } from "./notesWidget.js";
import { createTodoWidget } from "./todoWidget.js";
import { createGalleryWidget } from "./galleryWidget.js";
import { createWeatherWidget } from "./weatherWidget.js";
import { createBatteryWidget } from "./batteryWidget.js";

export const widgetRegistry = {

    /* =====================================
       CLOCK
    ===================================== */

    clock: {
        id: "clock",
        name: "Clock",
        defaultSize: "small",

        sizes: {
            small: { width: 210, height: 110 },
            medium: { width: 280, height: 145 },
            large: { width: 380, height: 190 }
        },

        defaultPosition: { x: 55, y: 210 },
        render: createClockWidget
    },


    /* =====================================
       CALENDAR
    ===================================== */

    calendar: {
        id: "calendar",
        name: "Calendar",
        defaultSize: "medium",

        sizes: {
            small: { width: 240, height: 190 },
            medium: { width: 320, height: 250 },
            large: { width: 440, height: 320 }
        },

        defaultPosition: { x: 930, y: 70 },
        render: createCalendarWidget
    },


    /* =====================================
       MUSIC
    ===================================== */

    music: {
        id: "music",
        name: "Music",
        defaultSize: "medium",

        sizes: {
            small: { width: 220, height: 115 },
            medium: { width: 320, height: 155 },
            large: { width: 420, height: 210 }
        },

        defaultPosition: { x: 480, y: 70 },
        render: createMusicWidget,
        init: initMusicWidget
    },


    /* =====================================
       NOTES
    ===================================== */

    notes: {
        id: "notes",
        name: "Daily Note",
        defaultSize: "medium",

        sizes: {
            small: { width: 210, height: 125 },
            medium: { width: 290, height: 175 },
            large: { width: 390, height: 240 }
        },

        defaultPosition: { x: 55, y: 370 },
        render: createNotesWidget
    },


    /* =====================================
       TO-DO
    ===================================== */

    todo: {
        id: "todo",
        name: "To-Do List",
        defaultSize: "medium",

        sizes: {
            small: { width: 210, height: 115 },
            medium: { width: 280, height: 155 },
            large: { width: 380, height: 210 }
        },

        defaultPosition: { x: 55, y: 210 },
        render: createTodoWidget
    },


    /* =====================================
       GALLERY
    ===================================== */

    gallery: {
        id: "gallery",
        name: "Photo Gallery",
        defaultSize: "medium",

        sizes: {
            small: { width: 220, height: 145 },
            medium: { width: 330, height: 200 },
            large: { width: 460, height: 280 }
        },

        defaultPosition: { x: 700, y: 370 },
        render: createGalleryWidget
    },


    /* =====================================
       WEATHER
    ===================================== */

    weather: {
        id: "weather",
        name: "Seoul Weather",
        defaultSize: "small",

        sizes: {
            small: { width: 210, height: 145 },
            medium: { width: 280, height: 180 },
            large: { width: 360, height: 220 }
        },

        defaultPosition: { x: 480, y: 260 },
        render: createWeatherWidget
    },


    /* =====================================
       BATTERY
    ===================================== */

    battery: {
        id: "battery",
        name: "Device Battery",
        defaultSize: "small",

        sizes: {
            small: { width: 210, height: 115 },
            medium: { width: 280, height: 155 },
            large: { width: 360, height: 200 }
        },

        defaultPosition: { x: 480, y: 470 },
        render: createBatteryWidget
    }

};
