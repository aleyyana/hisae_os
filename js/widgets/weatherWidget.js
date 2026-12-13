
/* =========================================
   HISAE OS — SEOUL WEATHER
========================================= */

export function createWeatherWidget() {

    return `
        <div class="weather-widget">

            <div class="weather-location">
                <span>SEOUL, SOUTH KOREA</span>
                <span>⌖</span>
            </div>

            <div class="weather-main">

                <div>
                    <div class="weather-temperature"
                         data-weather-temp>
                        --°
                    </div>

                    <div class="weather-condition"
                         data-weather-condition>
                        Loading weather...
                    </div>
                </div>

                <div class="weather-icon"
                     data-weather-icon>
                    ☁
                </div>

            </div>

            <div class="weather-details">

                <span data-weather-feels>
                    Feels like --
                </span>

                <span data-weather-humidity>
                    Humidity --
                </span>

            </div>

            <div class="weather-updated"
                 data-weather-updated>
                Connecting to Seoul...
            </div>

        </div>
    `;
}


export function initWeatherWidget(container) {

    const temperature = container.querySelector("[data-weather-temp]");
    const condition = container.querySelector("[data-weather-condition]");
    const icon = container.querySelector("[data-weather-icon]");
    const feels = container.querySelector("[data-weather-feels]");
    const humidity = container.querySelector("[data-weather-humidity]");
    const updated = container.querySelector("[data-weather-updated]");

    const weatherCodes = {
        0: ["Clear sky", "☀"],
        1: ["Mainly clear", "🌤"],
        2: ["Partly cloudy", "⛅"],
        3: ["Overcast", "☁"],
        45: ["Foggy", "🌫"],
        48: ["Rime fog", "🌫"],
        51: ["Light drizzle", "🌦"],
        53: ["Drizzle", "🌦"],
        55: ["Heavy drizzle", "🌧"],
        61: ["Light rain", "🌧"],
        63: ["Rain", "🌧"],
        65: ["Heavy rain", "🌧"],
        71: ["Light snow", "🌨"],
        73: ["Snow", "❄"],
        75: ["Heavy snow", "❄"],
        80: ["Rain showers", "🌦"],
        81: ["Rain showers", "🌧"],
        82: ["Heavy showers", "⛈"],
        95: ["Thunderstorm", "⛈"],
        96: ["Thunderstorm", "⛈"],
        99: ["Thunderstorm", "⛈"]
    };

    let cancelled = false;

    async function updateWeather() {

        try {

            const url = new URL(
                "https://api.open-meteo.com/v1/forecast"
            );

            url.search = new URLSearchParams({
                latitude: "37.5665",
                longitude: "126.9780",
                current: [
                    "temperature_2m",
                    "relative_humidity_2m",
                    "apparent_temperature",
                    "weather_code"
                ].join(","),
                timezone: "Asia/Seoul"
            });

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Weather API unavailable");
            }

            const data = await response.json();

            if (cancelled) return;

            const current = data.current;

            const [description, symbol] =
                weatherCodes[current.weather_code] ||
                ["Unknown conditions", "☁"];

            temperature.textContent =
                `${Math.round(current.temperature_2m)}°`;

            condition.textContent = description;

            icon.textContent = symbol;

            feels.textContent =
                `Feels like ${Math.round(current.apparent_temperature)}°`;

            humidity.textContent =
                `Humidity ${current.relative_humidity_2m}%`;

            updated.textContent =
                `Updated ${new Date().toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit"
                })} · Seoul`;

        } catch (error) {

            if (cancelled) return;

            console.error("Seoul weather:", error);

            condition.textContent = "Weather unavailable";
            updated.textContent = "Please try again later.";

        }

    }

    updateWeather();

    const interval = setInterval(updateWeather, 15 * 60 * 1000);

    return () => {
        cancelled = true;
        clearInterval(interval);
    };

}
