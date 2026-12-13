
/* =========================================
   HISAE OS — CLOCK
========================================= */

export function initClock() {

    const clock = document.querySelector("#desktop-clock");

    if (!clock) return;

    function updateClock() {

        const now = new Date();

        const time = now.toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit"
        });

        const date = now.toLocaleDateString("fr-FR", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });

        clock.textContent = `${date} · ${time}`;

    }

    updateClock();

    setInterval(updateClock, 1000);

}
