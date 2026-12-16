
const API_URL = "/api/metrics";

const colors = [
    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#a855f7"
];

let colorIndex = 0;

function updateGauge(gaugeId, valueId, value) {
    const gauge = document.getElementById(gaugeId);
    const valueElement = document.getElementById(valueId);

    const safeValue = Math.min(100, Math.max(0, value));

    gauge.style.setProperty("--value", `${safeValue}%`);
    gauge.style.setProperty(
        "--gauge-color",
        colors[colorIndex]
    );

    valueElement.textContent = `${safeValue.toFixed(1)}%`;
}

async function loadMetrics() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch metrics");
        }

        const data = await response.json();

        updateGauge("cpu-gauge", "cpu-value", data.cpu);
        updateGauge("ram-gauge", "ram-value", data.ram);

        document.getElementById("ram-details").textContent =
            `${data.ram_used} GB Used / ${data.ram_total} GB Total`;

        document.getElementById("datetime").textContent =
            data.datetime.replace("T", " ");

        colorIndex = (colorIndex + 1) % colors.length;

    } catch (error) {
        console.error("Monitoring Error:", error);
    }
}

document
    .getElementById("refresh-button")
    .addEventListener("click", loadMetrics);

loadMetrics();

setInterval(loadMetrics, 5000);
