
import {
    calendarCategories,
    calendarEvents
} from "../../apps/calendar/calendarData.js";

let calendarCurrentDate = new Date();
let calendarSelectedDate = new Date();
let calendarSelectedEvent = null;

const MONTHS = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function sameDay(a, b) {
    return formatDate(a) === formatDate(b);
}

function getEventsForDate(date) {
    return calendarEvents
        .filter(event => event.date === formatDate(date))
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

function getCategory(categoryId) {
    return calendarCategories[categoryId] || {
        label: categoryId || "Other",
        color: "#C5A982"
    };
}

function renderMonthGrid() {
    const year = calendarCurrentDate.getFullYear();
    const month = calendarCurrentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Monday = 0, Sunday = 6
    const offset = (firstDay.getDay() + 6) % 7;
    const totalCells = Math.ceil((offset + lastDay.getDate()) / 7) * 7;

    let html = "";

    for (let i = 0; i < totalCells; i++) {
        const dayNumber = i - offset + 1;

        if (dayNumber < 1 || dayNumber > lastDay.getDate()) {
            html += `<div class="mobile-calendar-day empty"></div>`;
            continue;
        }

        const date = new Date(year, month, dayNumber);
        const events = getEventsForDate(date);
        const isSelected = sameDay(date, calendarSelectedDate);
        const isToday = sameDay(date, new Date());

        html += `
            <button
                class="mobile-calendar-day
                    ${isSelected ? "selected" : ""}
                    ${isToday ? "today" : ""}"
                data-calendar-date="${formatDate(date)}"
                type="button"
            >
                <span class="mobile-calendar-day-number">${dayNumber}</span>

                <span class="mobile-calendar-dots">
                    ${events.slice(0, 3).map(event => {
                        const category = getCategory(event.category);
                        return `<i style="background:${category.color}"></i>`;
                    }).join("")}
                </span>
            </button>
        `;
    }

    return html;
}

function renderDayEvents() {
    const events = getEventsForDate(calendarSelectedDate);

    if (!events.length) {
        return `
            <div class="mobile-calendar-empty">
                <span>♡</span>
                <p>Nothing planned for this day.</p>
                <small>A little space for yourself.</small>
            </div>
        `;
    }

    return events.map(event => {
        const category = getCategory(event.category);

        return `
            <button
                class="mobile-calendar-event"
                type="button"
                data-calendar-event="${event.id}"
                style="--event-color:${category.color}"
            >
                <span class="mobile-calendar-event-time">
                    ${event.startTime || ""}
                    ${event.endTime ? `– ${event.endTime}` : ""}
                </span>

                <span class="mobile-calendar-event-content">
                    <strong>${event.title}</strong>
                    <small>${category.label}</small>
                </span>

                <span class="mobile-calendar-event-arrow">›</span>
            </button>
        `;
    }).join("");
}

function renderEventDetails() {
    if (!calendarSelectedEvent) return "";

    const event = calendarEvents.find(
        item => item.id === calendarSelectedEvent
    );

    if (!event) return "";

    const category = getCategory(event.category);

    return `
        <div class="mobile-calendar-overlay" data-calendar-overlay>
            <section class="mobile-calendar-detail" data-calendar-detail>
                <div class="mobile-calendar-detail-handle"></div>

                <button
                    class="mobile-calendar-detail-close"
                    data-calendar-close
                    type="button"
                    aria-label="Close"
                >×</button>

                <span
                    class="mobile-calendar-detail-category"
                    style="--event-color:${category.color}"
                >
                    ${category.label}
                </span>

                <h2>${event.title}</h2>

                <div class="mobile-calendar-detail-line">
                    <span>♡</span>
                    <div>
                        <strong>Date & time</strong>
                        <p>${event.date} · ${event.startTime || ""}
                            ${event.endTime ? `– ${event.endTime}` : ""}
                        </p>
                    </div>
                </div>

                ${event.location ? `
                    <div class="mobile-calendar-detail-line">
                        <span>⌖</span>
                        <div>
                            <strong>Location</strong>
                            <p>${event.location}</p>
                        </div>
                    </div>
                ` : ""}

                ${event.description ? `
                    <div class="mobile-calendar-detail-description">
                        <strong>About this event</strong>
                        <p>${event.description}</p>
                    </div>
                ` : ""}

                ${event.notes ? `
                    <div class="mobile-calendar-detail-notes">
                        <strong>Notes</strong>
                        <p>${event.notes}</p>
                    </div>
                ` : ""}
            </section>
        </div>
    `;
}

export function renderMobileCalendar() {
    const selectedEvents = getEventsForDate(calendarSelectedDate);

    return `
        <div class="mobile-calendar">

            <header class="mobile-calendar-header">
                <div>
                    <span class="mobile-calendar-eyebrow">HISAE'S SCHEDULE</span>
                    <h1>Calendar</h1>
                </div>

                <button
                    class="mobile-calendar-today"
                    type="button"
                    data-calendar-today
                >
                    Today
                </button>
            </header>

            <div class="mobile-calendar-month">
                <button
                    type="button"
                    data-calendar-prev
                    aria-label="Previous month"
                >‹</button>

                <h2>
                    ${MONTHS[calendarCurrentDate.getMonth()]}
                    ${calendarCurrentDate.getFullYear()}
                </h2>

                <button
                    type="button"
                    data-calendar-next
                    aria-label="Next month"
                >›</button>
            </div>

            <div class="mobile-calendar-weekdays">
                ${DAYS.map(day => `<span>${day}</span>`).join("")}
            </div>

            <div class="mobile-calendar-grid">
                ${renderMonthGrid()}
            </div>

            <section class="mobile-calendar-agenda">
                <div class="mobile-calendar-agenda-header">
                    <div>
                        <span>YOUR AGENDA</span>
                        <h3>
                            ${calendarSelectedDate.toLocaleDateString("en-US", {
                                weekday: "long",
                                month: "long",
                                day: "numeric"
                            })}
                        </h3>
                    </div>

                    <small>${selectedEvents.length} event${selectedEvents.length === 1 ? "" : "s"}</small>
                </div>

                <div class="mobile-calendar-events">
                    ${renderDayEvents()}
                </div>
            </section>

            ${renderEventDetails()}
        </div>
    `;
}

export function handleMobileCalendarClick(event, refresh) {
    const target = event.target;

    if (target.closest("[data-calendar-prev]")) {
        calendarCurrentDate = new Date(
            calendarCurrentDate.getFullYear(),
            calendarCurrentDate.getMonth() - 1,
            1
        );
        refresh();
        return true;
    }

    if (target.closest("[data-calendar-next]")) {
        calendarCurrentDate = new Date(
            calendarCurrentDate.getFullYear(),
            calendarCurrentDate.getMonth() + 1,
            1
        );
        refresh();
        return true;
    }

    if (target.closest("[data-calendar-today]")) {
        calendarCurrentDate = new Date();
        calendarSelectedDate = new Date();
        calendarSelectedEvent = null;
        refresh();
        return true;
    }

    const dateButton = target.closest("[data-calendar-date]");

    if (dateButton) {
        const [year, month, day] = dateButton.dataset.calendarDate
            .split("-")
            .map(Number);

        calendarSelectedDate = new Date(year, month - 1, day);
        calendarSelectedEvent = null;
        refresh();
        return true;
    }

    const eventButton = target.closest("[data-calendar-event]");

    if (eventButton) {
        calendarSelectedEvent = eventButton.dataset.calendarEvent;
        refresh();
        return true;
    }

    if (
        target.closest("[data-calendar-close]") ||
        target.matches("[data-calendar-overlay]")
    ) {
        calendarSelectedEvent = null;
        refresh();
        return true;
    }

    return false;
}

export function resetMobileCalendar() {
    calendarCurrentDate = new Date();
    calendarSelectedDate = new Date();
    calendarSelectedEvent = null;
}
