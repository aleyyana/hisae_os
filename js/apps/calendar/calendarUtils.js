
export function formatDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function parseDateKey(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day);
}

export function getMonthName(date) {
    return date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });
}

export function getMonthDays(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    // Days from previous month
    for (let i = 0; i < offset; i++) {
        days.push({
            date: new Date(year, month, i - offset + 1),
            currentMonth: false
        });
    }

    // Current month
    for (let day = 1; day <= daysInMonth; day++) {
        days.push({
            date: new Date(year, month, day),
            currentMonth: true
        });
    }

    // Complete the last week
    while (days.length % 7 !== 0) {
        const lastDate = days[days.length - 1].date;

        days.push({
            date: new Date(
                lastDate.getFullYear(),
                lastDate.getMonth(),
                lastDate.getDate() + 1
            ),
            currentMonth: false
        });
    }

    return days;
}

export function formatEventTime(event) {
    if (!event.startTime) return "All day";

    if (!event.endTime) return event.startTime;

    return `${event.startTime} – ${event.endTime}`;
}

export function getEventsForDate(events, date) {
    const key = formatDateKey(date);

    return events
        .filter(event => event.date === key)
        .sort((a, b) => {
            if (!a.startTime) return -1;
            if (!b.startTime) return 1;

            return a.startTime.localeCompare(b.startTime);
        });
}
