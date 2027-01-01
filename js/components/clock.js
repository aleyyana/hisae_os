
/* =========================================
   HISAE OS — CLOCK
   Seoul, South Korea
========================================= */

export function initClock() {

    const clock = document.querySelector("#desktop-clock");

    if (!clock) return;

    function updateClock() {

        const now = new Date();

        const time = now.toLocaleTimeString("fr-FR", {
            timeZone: "Asia/Seoul",
            hour: "2-digit",
            minute: "2-digit"
        });

        const date = now.toLocaleDateString("en-US", {
            timeZone: "Asia/Seoul",
            weekday: "short",
            day: "numeric",
            month: "short"
        });

        clock.textContent = `${date} · ${time}`;

    }

    updateClock();

    setInterval(updateClock, 1000);

}
