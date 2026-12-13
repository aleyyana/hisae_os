
import { createClockWidget } from "./clockWidget.js";
import { createCalendarWidget } from "./calendarWidget.js";
import { createMusicWidget } from "./musicWidget.js";
import { createNotesWidget } from "./notesWidget.js";
import { createTodoWidget } from "./todoWidget.js";
import { createGalleryWidget } from "./galleryWidget.js";
import { createWeatherWidget } from "./weatherWidget.js";
import { createBatteryWidget } from "./batteryWidget.js";

export const widgetRegistry = {

    clock: {
        id: "clock",
        name: "Clock",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 55, y: 210 },
        render: createClockWidget
    },

    calendar: {
        id: "calendar",
        name: "Calendar",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 55, y: 375 },
        render: createCalendarWidget
    },

    music: {
        id: "music",
        name: "Music",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 325, y: 210 },
        render: createMusicWidget
    },

    notes: {
        id: "notes",
        name: "Daily Note",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 325, y: 375 },
        render: createNotesWidget
    },

   todo: {
    id: "todo",
    name: "To-Do List",

    defaultSize: "medium",

    sizes: {
        small: {
            width: 210,
            height: 115
        },

        medium: {
            width: 280,
            height: 155
        },

        large: {
            width: 380,
            height: 210
        }
    },

    defaultPosition: { x: 55, y: 210 },
    render: createTodoWidget
},

        gallery: {
        id: "gallery",
        name: "Photo Gallery",
        defaultSize: "medium",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 630, y: 480 },
        render: createGalleryWidget
    },

        weather: {
        id: "weather",
        name: "Seoul Weather",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 930, y: 210 },
        render: createWeatherWidget
    },

        battery: {
        id: "battery",
        name: "Device Battery",
        defaultSize: "small",
            sizes: {
                small: {
                    width: 240,
                    height: 130
                },

                medium: {
                    width: 350,
                    height: 190
                },

                large: {
                    width: 500,
                    height: 260
                }
            },
        defaultPosition: { x: 930, y: 420 },
        render: createBatteryWidget
    }

};
