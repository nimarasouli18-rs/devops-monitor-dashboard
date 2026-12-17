const API_URL = "/api/metrics";

// Background colors: replaced by the BG_COLORS env var coming from the API
let bgColors = ["#101827", "#14532d", "#4c1d95"];

// Gauge accent colors (cosmetic)
const gaugeColors = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7"];

let colorIndex = 0;

function updateGauge(gaugeId, valueId, value) {
    const gauge = document.getElementById(gaugeId);
    const valueElement = document.getElementById(valueId);

    const safeValue = Math.min(100, Math.max(0, value));

    gauge.style.setProperty("--value", `${safeValue}%`);
    gauge.style.setProperty(
        "--gauge-color",
        gaugeColors[colorIndex % gaugeColors.length]
    );

    valueElement.textContent = `${safeValue.toFixed(1)}%`;
}

async function loadMetrics() {
    try {
        const response = await fetch(API_URL, { cache: "no-store" });

        if (!response.ok) {
            throw new Error("Failed to fetch metrics");
        }

        const data = await response.json();

        if (Array.isArray(data.colors) && data.colors.length > 0) {
            bgColors = data.colors;
        }

        colorIndex = (colorIndex + 1) % (gaugeColors.length * bgColors.length);

        updateGauge("cpu-gauge", "cpu-value", data.cpu);
        updateGauge("ram-gauge", "ram-value", data.ram);

        document.getElementById("ram-details").textContent =
            `${data.ram_used} GB Used / ${data.ram_total} GB Total`;

        document.getElementById("app-usage").textContent =
            `CPU ${data.app_cpu}% | RAM ${data.app_ram_mb} MB`;

        document.getElementById("datetime").textContent =
            data.datetime.replace("T", " ");

        // Background color changes on every refresh
        document.body.style.background = bgColors[colorIndex % bgColors.length];

    } catch (error) {
        console.error("Monitoring Error:", error);
    }
}

document
    .getElementById("refresh-button")
    .addEventListener("click", loadMetrics);

loadMetrics();

setInterval(loadMetrics, 5000);