
/* =========================================
   HISAE OS — CLOCK WIDGET
   Seoul, South Korea
========================================= */

export function createClockWidget() {

    return `
        <div class="clock-widget">

            <span class="widget-eyebrow">
                SEOUL'S LOCAL TIME
            </span>

            <div class="clock-time" data-clock-time>
                --:--
            </div>

            <div class="clock-date" data-clock-date>
                Loading date...
            </div>

        </div>
    `;
}

export function initClockWidget(container) {

    const timeElement = container.querySelector("[data-clock-time]");
    const dateElement = container.querySelector("[data-clock-date]");

    if (!timeElement || !dateElement) return;

    function update() {

        const now = new Date();

        const time = now.toLocaleTimeString("fr-FR", {
            timeZone: "Asia/Seoul",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

        const date = now.toLocaleDateString("en-US", {
            timeZone: "Asia/Seoul",
            weekday: "long",
            day: "numeric",
            month: "long"
        });

        timeElement.textContent = time;
        dateElement.textContent = date;

    }

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);

}
