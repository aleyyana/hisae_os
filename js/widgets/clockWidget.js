
export function createClockWidget() {

    return `
        <div class="clock-widget">

            <span class="widget-eyebrow">
                HISAE'S LOCAL TIME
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

        timeElement.textContent = now.toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit"
        });

        dateElement.textContent = now.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    }

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);

}
