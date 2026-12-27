
/* =========================================
   HISAE OS — NOTIFICATION CENTER
========================================= */

const notifications = [
    {
        id: "notification-001",
        app: "Messages",
        icon: "♡",
        type: "message",
        title: "Yuna Kim",
        message: "Are we still meeting tomorrow? ♡",
        time: "now",
        read: false
    },
    {
        id: "notification-002",
        app: "Instagram",
        icon: "◎",
        type: "instagram",
        title: "yuna.jpg",
        message: "liked your story.",
        time: "5 min ago",
        read: false
    },
    {
        id: "notification-003",
        app: "Calendar",
        icon: "31",
        type: "calendar",
        title: "Content planning",
        message: "Tomorrow at 10:00.",
        time: "20 min ago",
        read: false
    },
    {
        id: "notification-004",
        app: "Mail",
        icon: "✉",
        type: "mail",
        title: "Maison de Fleur",
        message: "New email about your winter campaign.",
        time: "1 hour ago",
        read: false
    }
];

let notificationContainer = null;
let notificationCounter = 5;

function escapeNotificationHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

export function getNotifications() {
    return [...notifications];
}

export function renderLockNotifications() {
    return `
        <div class="mobile-notifications">
            <div class="mobile-notification-heading">
                NOTIFICATIONS
                <span>${notifications.length}</span>
            </div>

            ${notifications.length
                ? notifications.slice(0, 4).map(notification => `
                    <article class="mobile-notification">
                        <div class="notification-icon ${notification.type}-icon">
                            ${escapeNotificationHTML(notification.icon)}
                        </div>

                        <div class="notification-content">
                            <div class="notification-top">
                                <strong>${escapeNotificationHTML(notification.app)}</strong>
                                <small>${escapeNotificationHTML(notification.time)}</small>
                            </div>

                            <p>
                                <b>${escapeNotificationHTML(notification.title)}</b>
                                ${escapeNotificationHTML(notification.message)}
                            </p>
                        </div>
                    </article>
                `).join("")
                : `<p class="mobile-notification-empty">No notifications ♡</p>`
            }
        </div>
    `;
}

function createNotificationContainer() {
    if (notificationContainer?.isConnected) return;

    notificationContainer = document.createElement("div");
    notificationContainer.className = "hisae-notification-container";
    notificationContainer.setAttribute("aria-live", "polite");

    document.body.appendChild(notificationContainer);
}

function removeToast(element) {
    if (!element) return;

    element.classList.add("notification-leaving");

    setTimeout(() => element.remove(), 300);
}

function showToast(notification) {
    createNotificationContainer();

    const toast = document.createElement("article");
    toast.className = "hisae-toast";

    toast.innerHTML = `
        <div class="hisae-toast-icon ${notification.type}-icon">
            ${escapeNotificationHTML(notification.icon)}
        </div>

        <div class="hisae-toast-content">
            <div class="hisae-toast-heading">
                <strong>${escapeNotificationHTML(notification.app)}</strong>
                <small>${escapeNotificationHTML(notification.time)}</small>
            </div>

            <strong class="hisae-toast-title">
                ${escapeNotificationHTML(notification.title)}
            </strong>

            <p>${escapeNotificationHTML(notification.message)}</p>
        </div>

        <button class="hisae-toast-close"
                aria-label="Dismiss notification">×</button>
    `;

    toast.querySelector(".hisae-toast-close").addEventListener("click", () => {
        removeToast(toast);
    });

    notificationContainer.prepend(toast);

    requestAnimationFrame(() => {
        toast.classList.add("notification-visible");
    });

    setTimeout(() => removeToast(toast), 6500);
}

export function notify({
    app = "Hisae OS",
    icon = "♡",
    type = "system",
    title = "New notification",
    message = "",
    time = "now",
    silent = false
} = {}) {
    const notification = {
        id: `notification-${notificationCounter++}`,
        app,
        icon,
        type,
        title,
        message,
        time,
        read: false
    };

    notifications.unshift(notification);

    // Keep the notification history manageable.
    if (notifications.length > 30) {
        notifications.length = 30;
    }

    document.dispatchEvent(new CustomEvent("hisae:notification", {
        detail: notification
    }));

    if (!silent) {
        showToast(notification);
    }

    return notification;
}

export function initNotifications() {
    createNotificationContainer();

    // Small welcome notification when the system starts.
    setTimeout(() => {
        notify({
            app: "Hisae OS",
            icon: "✧",
            type: "system",
            title: "Good to see you, Hisae",
            message: "Ready to work ?"
        });
    }, 1200);
}

let batteryNotificationShown = false;

export async function initBatteryNotifications() {
    // Vérifie si le navigateur supporte l'API Battery
    if (!("getBattery" in navigator)) {
        console.log("Battery API not supported");
        return;
    }

    const battery = await navigator.getBattery();

    function checkBattery() {
        // Batterie faible : 20 % ou moins
        if (battery.level <= 0.20 && !battery.charging) {

            if (!batteryNotificationShown) {
                notify({
                    app: "Hisae OS",
                    icon: "⌁",
                    type: "system",
                    title: "Battery Low",
                    message: `Your battery is at ${Math.round(battery.level * 100)}%. Connect your charger.`,
                });

                batteryNotificationShown = true;
            }

        } else {
            batteryNotificationShown = false;
        }
    }

    checkBattery();

    battery.addEventListener("levelchange", checkBattery);
    battery.addEventListener("chargingchange", checkBattery);
}