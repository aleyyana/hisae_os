
const STORAGE_KEY = "hisae-os-widgets";

export function getWidgetSettings() {

    try {
        return JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {};
    } catch (error) {
        console.warn("Widget storage unavailable:", error);
        return {};
    }

}

export function saveWidgetSettings(settings) {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(settings)
        );
    } catch (error) {
        console.warn("Could not save widget settings:", error);
    }

}
