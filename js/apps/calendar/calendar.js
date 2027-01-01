
import {
    calendarEvents,
    calendarCategories
} from "./calendarData.js";

import {
    formatDateKey,
    getMonthName,
    getMonthDays,
    getEventsForDate,
    formatEventTime
} from "./calendarUtils.js";

import { notify } from "../../core/notifications.js";


export function renderCalendar(container) {
    let currentDate = new Date();
    let selectedDate = new Date();
    let activeEvent = null;

    const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    function render() {
        const days = getMonthDays(currentDate);
        const selectedKey = formatDateKey(selectedDate);
        const todayKey = formatDateKey(new Date());

        const daysHTML = days.map(({ date, currentMonth }) => {
            const key = formatDateKey(date);
            const dayEvents = getEventsForDate(calendarEvents, date);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;

            const eventHTML = dayEvents.slice(0, 2).map(event => {
                const category = calendarCategories[event.category];
                const color = category?.color || "#A8757D";

                return `
                    <button
                        class="calendar-event"
                        type="button"
                        data-event-id="${event.id}"
                        style="--event-color: ${color}"
                        title="${event.title}"
                    >
                        <span class="calendar-event-time">
                            ${event.startTime || "All day"}
                        </span>
                        <span class="calendar-event-title">
                            ${event.title}
                        </span>
                    </button>
                `;
            }).join("");

            const remaining = dayEvents.length - 2;

            return `
                <div
                    class="
                        calendar-cell
                        ${currentMonth ? "" : "outside-month"}
                        ${isSelected ? "selected" : ""}
                        ${isToday ? "is-today" : ""}
                    "
                    data-date="${key}"
                >
                    <button
                        class="calendar-day-select"
                        type="button"
                        data-select-date="${key}"
                        aria-label="Select ${key}"
                    >
                        <span>${date.getDate()}</span>
                    </button>

                    <div class="calendar-cell-events">
                        ${eventHTML}
                        ${remaining > 0
                            ? `<span class="calendar-more">+${remaining} more</span>`
                            : ""}
                    </div>
                </div>
            `;
        }).join("");

        const selectedEvents = getEventsForDate(
            calendarEvents,
            selectedDate
        );

        const selectedDateLabel = selectedDate.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );

        const agendaHTML = selectedEvents.length
            ? selectedEvents.map(event => {
                const category = calendarCategories[event.category];

                return `
                    <button
                        class="calendar-agenda-event"
                        type="button"
                        data-event-id="${event.id}"
                        style="--event-color: ${category?.color || "#A8757D"}"
                    >
                        <span class="agenda-event-line"></span>
                        <span class="agenda-event-content">
                            <strong>${event.title}</strong>
                            <small>
                                ${formatEventTime(event)}
                                · ${category?.label || "Other"}
                            </small>
                        </span>
                        <span class="agenda-event-arrow">›</span>
                    </button>
                `;
            }).join("")
            : `
                <div class="calendar-empty">
                    <span>♡</span>
                    <p>No events planned</p>
                    <small>A little room to breathe.</small>
                </div>
            `;

        container.innerHTML = `
            <div class="calendar-app">

                <header class="calendar-toolbar">

                    <div class="calendar-brand">
                        <span class="calendar-eyebrow">HISAE'S PLANNER</span>
                        <h1>${getMonthName(currentDate)}</h1>
                    </div>

                    <div class="calendar-navigation">
                        <button
                            type="button"
                            class="calendar-today-button"
                            data-action="today"
                        >
                            Today
                        </button>

                        <button
                            type="button"
                            class="calendar-nav-button"
                            data-action="previous"
                            aria-label="Previous month"
                        >‹</button>

                        <button
                            type="button"
                            class="calendar-nav-button"
                            data-action="next"
                            aria-label="Next month"
                        >›</button>
                    </div>

                </header>

                <div class="calendar-layout">

                    <section class="calendar-month-view">

                        <div class="calendar-weekdays">
                            ${weekdays.map(day => `
                                <span>${day}</span>
                            `).join("")}
                        </div>

                        <div class="calendar-days-grid">
                            ${daysHTML}
                        </div>

                    </section>

                    <aside class="calendar-agenda">

                        <div class="calendar-agenda-heading">
                            <span class="calendar-eyebrow">
                                DAILY AGENDA
                            </span>
                            <h2>${selectedDateLabel}</h2>
                            <span class="calendar-agenda-count">
                                ${selectedEvents.length}
                                ${selectedEvents.length === 1 ? "event" : "events"}
                            </span>
                        </div>

                        <div class="calendar-agenda-list">
                            ${agendaHTML}
                        </div>

                        <div class="calendar-agenda-footer">
                            <span>♡</span>
                            <p>Make time for yourself.</p>
                        </div>

                    </aside>

                </div>

                <div class="calendar-modal-container"></div>

            </div>
        `;

        if (activeEvent) {
            renderEventModal(activeEvent);
        }
    }

    function renderEventModal(event) {
        const category = calendarCategories[event.category] || {
            label: "Other",
            color: "#A8757D"
        };

        const date = new Date(`${event.date}T12:00:00`);

        const dateLabel = date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });

        const modalContainer = container.querySelector(
            ".calendar-modal-container"
        );

        if (!modalContainer) return;

        modalContainer.innerHTML = `
            <div class="calendar-modal-backdrop" data-action="close-modal">
                <section
                    class="calendar-event-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="calendar-modal-title"
                >
                    <button
                        class="calendar-modal-close"
                        type="button"
                        data-action="close-modal"
                        aria-label="Close"
                    >×</button>

                    <div
                        class="calendar-modal-category"
                        style="--event-color: ${category.color}"
                    >
                        <span></span>
                        ${category.label}
                    </div>

                    <h2 id="calendar-modal-title">${event.title}</h2>

                    <div class="calendar-modal-details">

                        <div class="calendar-modal-detail">
                            <span>♡</span>
                            <div>
                                <strong>${dateLabel}</strong>
                                <small>${formatEventTime(event)}</small>
                            </div>
                        </div>

                        ${event.location ? `
                            <div class="calendar-modal-detail">
                                <span>⌖</span>
                                <div>
                                    <strong>${event.location}</strong>
                                    <small>Location</small>
                                </div>
                            </div>
                        ` : ""}

                    </div>

                    ${event.description ? `
                        <div class="calendar-modal-description">
                            <span class="calendar-eyebrow">ABOUT THIS EVENT</span>
                            <p>${event.description}</p>
                        </div>
                    ` : ""}

                    ${event.notes ? `
                        <div class="calendar-modal-notes">
                            <span class="calendar-eyebrow">NOTES</span>
                            <p>${event.notes}</p>
                        </div>
                    ` : ""}

                    <div class="calendar-modal-footer">
                        HISAE'S PERSONAL CALENDAR <span>♡</span>
                    </div>

                </section>
            </div>
        `;

        const dialog = modalContainer.querySelector(
            ".calendar-event-modal"
        );

        dialog?.focus();
    }

    function handleClick(event) {
        const actionButton = event.target.closest("[data-action]");

        if (actionButton) {
            const action = actionButton.dataset.action;

            if (action === "previous") {
                currentDate = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() - 1,
                    1
                );
                selectedDate = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    1
                );
                render();
                return;
            }

            if (action === "next") {
                currentDate = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() + 1,
                    1
                );
                selectedDate = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    1
                );
                render();
                return;
            }

            if (action === "today") {
                currentDate = new Date();
                selectedDate = new Date();
                render();
                return;
            }

            if (action === "close-modal") {
                if (
                    event.target === actionButton ||
                    event.target.classList.contains("calendar-modal-backdrop")
                ) {
                    activeEvent = null;
                    render();
                }
                return;
            }
        }

        const eventButton = event.target.closest("[data-event-id]");

        if (eventButton) {
            activeEvent = calendarEvents.find(
                item => item.id === eventButton.dataset.eventId
            ) || null;

            if (activeEvent) render();
            return;
        }

        const dateButton = event.target.closest("[data-select-date]");

        if (dateButton) {
            selectedDate = new Date(
                `${dateButton.dataset.selectDate}T12:00:00`
            );
            render();
        }
    }

    notify({
    app: "Calendar",
    icon: "04",
    type: "calendar",
    title: "Content planning",
    message: "Don't forget to make the video fdor the collaboration with Genshin Impact."
});

    function handleKeydown(event) {
        if (event.key === "Escape" && activeEvent) {
            activeEvent = null;
            render();
        }
    }

    container.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeydown);

    render();

    return () => {
        container.removeEventListener("click", handleClick);
        document.removeEventListener("keydown", handleKeydown);
    };
}
