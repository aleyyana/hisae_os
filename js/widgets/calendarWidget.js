
import { calendarEvents, calendarCategories } from "../apps/calendar/calendarData.js";

export function createCalendarWidget() {
    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();

    const firstDay = new Date(year, month, 1).getDay();
    const offset = (firstDay + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

    let daysHTML = weekdays.map(day => `
        <span class="calendar-weekday">${day}</span>
    `).join("");

    for (let i = 0; i < offset; i++) {
        daysHTML += `<span class="calendar-day empty"></span>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateString = [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");

        const dayEvents = calendarEvents.filter(
            event => event.date === dateString
        );

        const indicators = dayEvents.slice(0, 3).map(event => {
            const category = calendarCategories[event.category];

            return `
                <span
                    class="calendar-event-dot"
                    style="background-color: ${category?.color || "#A8757D"}"
                ></span>
            `;
        }).join("");

        daysHTML += `
            <span class="calendar-day ${day === today ? "today" : ""}">
                <span class="calendar-day-number">${day}</span>
                <span class="calendar-day-events">
                    ${indicators}
                </span>
            </span>
        `;
    }

    return `
        <div class="calendar-widget">

            <div class="calendar-heading">
                <span>
                    ${now.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric"
                    })}
                </span>
                <span class="calendar-decoration">♡</span>
            </div>

            <div class="calendar-grid">
                ${daysHTML}
            </div>

        </div>
    `;
}
