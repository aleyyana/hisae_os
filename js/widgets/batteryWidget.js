
/* =========================================
   HISAE OS — DEVICE BATTERY
========================================= */

// Demo values: replace with connected device data later.

const devices = [
    { id: "iphone", name: "iPhone", icon: "♧", level: 86 },
    { id: "ipad", name: "iPad", icon: "▣", level: 72 },
    { id: "macbook", name: "MacBook", icon: "▱", level: 94 },
    { id: "airpods", name: "AirPods", icon: "♫", level: 38 },
    { id: "watch", name: "Apple Watch", icon: "◷", level: 65 }
];

export function createBatteryWidget() {

    return `
        <div class="battery-widget">

            <div class="battery-heading">
                <span>MY DEVICES</span>
                <span>♡</span>
            </div>

            <div class="battery-list">

                ${devices.map(device => `

                    <div class="battery-device">

                        <div class="battery-device-icon">
                            ${device.icon}
                        </div>

                        <div class="battery-device-info">

                            <div class="battery-device-top">

                                <span>${device.name}</span>

                                <span>${device.level}%</span>

                            </div>

                            <div class="battery-track">

                                <div
                                    class="battery-fill ${device.level <= 40 ? "low" : ""}"
                                    style="width: ${device.level}%"
                                ></div>

                            </div>

                        </div>

                    </div>

                `).join("")}

            </div>

            <div class="battery-caption">
                DEMO DEVICE STATUS · NOT LIVE
            </div>

        </div>
    `;
}
