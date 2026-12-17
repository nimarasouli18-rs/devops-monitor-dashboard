import os
from datetime import datetime

import psutil
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

DEFAULT_COLORS = "#101827,#14532d,#4c1d95"

# Background colors come from the BG_COLORS env var (comma-separated),
# so they can be changed without rebuilding the image or touching the source.
COLORS = [
    c.strip()
    for c in os.getenv("BG_COLORS", DEFAULT_COLORS).split(",")
    if c.strip()
]

app = FastAPI(
    title="DevOps Monitor Dashboard",
    description="System Monitoring Application",
    version="1.0.0"
)

app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static"
)

templates = Jinja2Templates(directory="app/templates")

# The web app process itself (shown as extra info next to the gauges)
process = psutil.Process(os.getpid())
process.cpu_percent(None)  # prime the first measurement


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/api/metrics")
def get_metrics():
    # Machine-wide usage (visibly changes) - drives the gauges
    cpu_usage = psutil.cpu_percent(interval=0.1)
    memory = psutil.virtual_memory()

    # Usage of the web app process itself
    app_cpu = process.cpu_percent(interval=None)
    app_ram_mb = process.memory_info().rss / (1024 ** 2)

    return {
        "cpu": cpu_usage,
        "ram": memory.percent,
        "ram_total": round(memory.total / (1024 ** 3), 2),
        "ram_used": round(memory.used / (1024 ** 3), 2),
        "app_cpu": round(app_cpu, 1),
        "app_ram_mb": round(app_ram_mb, 1),
        "datetime": datetime.now().isoformat(timespec="seconds"),
        "colors": COLORS
    }