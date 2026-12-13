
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

        daysHTML += `
            <span class="calendar-day ${day === today ? "today" : ""}">
                ${day}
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
