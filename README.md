<div dir="rtl">

# داشبورد مانیتورینگ DevOps

[English](README.md) | فارسی

یک وب‌اپ ساده‌ی مانیتورینگ که با **پایتون (FastAPI)** نوشته شده و با **Docker Compose** اجرا می‌شود.
صفحه‌ی «Hello World» را نمایش می‌دهد که تاریخ و ساعت، مصرف CPU و RAM را نشان می‌دهد و با هر بار refresh رنگ بک‌گراند آن تغییر می‌کند.

## ویژگی‌ها

- نمایش صفحه‌ی «Hello World» در مسیر `/`
- گیج‌های زنده‌ی **CPU** و **RAM** (مصرف کل سیستم) به‌همراه مصرف خودِ پروسه‌ی Web App
- نمایش **تاریخ و ساعت** سرور که با هر refresh به‌روزرسانی می‌شود
- تغییر رنگ بک‌گراند با هر refresh (حداقل ۳ رنگ)
- **رنگ‌ها در زمان اجرا قابل تغییرند** (از طریق environment variable)؛ بدون Build مجدد Image و بدون تغییر در سورس برنامه
- refresh خودکار هر ۵ ثانیه و دکمه‌ی دستی **Refresh Metrics**
- API با خروجی JSON (`/api/metrics`)، endpoint سلامت (`/health`) و مستندات Swagger (`/docs`)
- Healthcheck برای کانتینر و `restart: unless-stopped`
- راه‌اندازی با یک دستور از طریق `scripts/run.sh`

## تکنولوژی‌ها

| بخش       | تکنولوژی                         |
|-----------|----------------------------------|
| Backend   | Python 3.12, FastAPI, Uvicorn    |
| Metrics   | psutil                           |
| Frontend  | Jinja2 template, vanilla JS, CSS |
| Packaging | Docker, Docker Compose           |

## ساختار پروژه

</div>

```
.
├── app/
│   ├── main.py            # FastAPI app, routes, metrics
│   ├── templates/
│   │   └── index.html     # Dashboard page
│   └── static/
│       ├── css/style.css
│       └── js/app.js      # Fetches metrics, updates gauges and background
├── scripts/
│   └── run.sh             # One-command setup and start
├── compose.yml
├── Dockerfile
├── requirements.txt
├── README.md
└── README.fa.md
```

<div dir="rtl">

## راه‌اندازی

### پیش‌نیاز

- [Docker](https://docs.docker.com/get-docker/) به‌همراه پلاگین Compose

### اجرا

</div>

```bash
git clone https://github.com/nimarasouli18-rs/devops-monitor-dashboard.git
cd devops-monitor-dashboard
./scripts/run.sh
```

<div dir="rtl">

سپس آدرس <http://localhost:8082> را در مرورگر باز کنید.

یا به‌صورت دستی:

</div>

```bash
docker compose up -d --build
```

<div dir="rtl">

توقف و حذف کانتینر:

</div>

```bash
docker compose down
```

<div dir="rtl">

## تغییر رنگ‌های بک‌گراند

رنگ‌ها از environment variable با نام `BG_COLORS` (کدهای hex جدا شده با ویرگول) خوانده می‌شوند که در `compose.yml` تعریف شده است:

</div>

```yaml
environment:
  BG_COLORS: "#101827,#14532d,#4c1d95,#7c2d12"
```

<div dir="rtl">

برای اعمال رنگ‌های جدید، مقدار را ویرایش کنید و کانتینر را دوباره بسازید. **نیازی به Build مجدد Image نیست:**

</div>

```bash
docker compose up -d
```

<div dir="rtl">

اگر `BG_COLORS` تنظیم نشود، از ۳ رنگ پیش‌فرض استفاده می‌شود.

## Endpointها

| متد | مسیر           | توضیح                                             |
|-----|----------------|---------------------------------------------------|
| GET | `/`            | صفحه‌ی داشبورد                                     |
| GET | `/api/metrics` | مصرف CPU/RAM، مصرف اپ، زمان فعلی و رنگ‌ها          |
| GET | `/health`      | بررسی سلامت: `{"status": "healthy"}`              |
| GET | `/docs`        | Swagger UI                                        |

نمونه‌ی پاسخ `/api/metrics`:

</div>

```json
{
  "cpu": 12.5,
  "ram": 48.3,
  "ram_total": 15.6,
  "ram_used": 7.5,
  "app_cpu": 0.4,
  "app_ram_mb": 51.8,
  "datetime": "2026-12-17T16:36:00",
  "colors": ["#101827", "#14532d", "#4c1d95"]
}
```

<div dir="rtl">

## نکات

- گیج‌ها مصرف کل CPU و RAM سیستم را نشان می‌دهند. مصرف خودِ پروسه‌ی Web App در بخش **Web App usage** نمایش داده می‌شود.
- پورت `8082` روی هاست به پورت `8000` داخل کانتینر متصل است.
- بعد از تغییر کد برنامه، Image را با `docker compose up -d --build` دوباره بسازید.
=======================================================================================================================
</div>
# DevOps Monitor Dashboard

English | [فارسی](README.fa.md)

A small monitoring web app built with **Python (FastAPI)** and run with **Docker Compose**.
It serves a "Hello World" page that shows the current date/time, CPU and RAM usage, and changes the page background color on every refresh.

## Features

- "Hello World" page served at `/`
- Live **CPU** and **RAM** usage gauges (machine-wide), plus the usage of the web app process itself
- Current **date and time** from the server, updated on every refresh
- Page background color changes on every refresh (at least 3 colors)
- **Colors are configurable at runtime** through an environment variable: no image rebuild and no source change
- Auto-refresh every 5 seconds, plus a manual **Refresh Metrics** button
- JSON API (`/api/metrics`), health endpoint (`/health`) and Swagger docs (`/docs`)
- Container healthcheck and `restart: unless-stopped`
- One-command startup with `scripts/run.sh`

## Tech Stack

| Layer     | Technology                       |
|-----------|----------------------------------|
| Backend   | Python 3.12, FastAPI, Uvicorn    |
| Metrics   | psutil                           |
| Frontend  | Jinja2 template, vanilla JS, CSS |
| Packaging | Docker, Docker Compose           |

## Project Structure

```
.
├── app/
│   ├── main.py            # FastAPI app, routes, metrics
│   ├── templates/
│   │   └── index.html     # Dashboard page
│   └── static/
│       ├── css/style.css
│       └── js/app.js      # Fetches metrics, updates gauges and background
├── scripts/
│   └── run.sh             # One-command setup and start
├── compose.yml
├── Dockerfile
├── requirements.txt
├── README.md
└── README.fa.md
```

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) with the Compose plugin

### Run

```bash
git clone https://github.com/nimarasouli18-rs/devops-monitor-dashboard.git
cd devops-monitor-dashboard
./scripts/run.sh
```

Then open <http://localhost:8082>.

Or run it manually:

```bash
docker compose up -d --build
```

Stop and remove the container:

```bash
docker compose down
```

## Changing the Background Colors

Colors are read from the `BG_COLORS` environment variable (comma-separated hex values) defined in `compose.yml`:

```yaml
environment:
  BG_COLORS: "#101827,#14532d,#4c1d95,#7c2d12"
```

To apply new colors, edit the value and recreate the container. **No image rebuild is needed:**

```bash
docker compose up -d
```

If `BG_COLORS` is not set, three default colors are used.

## API Endpoints

| Method | Path           | Description                                        |
|--------|----------------|----------------------------------------------------|
| GET    | `/`            | Dashboard page                                     |
| GET    | `/api/metrics` | CPU/RAM usage, app usage, current time, colors     |
| GET    | `/health`      | Health check: `{"status": "healthy"}`              |
| GET    | `/docs`        | Swagger UI                                         |

Example `/api/metrics` response:

```json
{
  "cpu": 12.5,
  "ram": 48.3,
  "ram_total": 15.6,
  "ram_used": 7.5,
  "app_cpu": 0.4,
  "app_ram_mb": 51.8,
  "datetime": "2026-12-17T16:36:00",
  "colors": ["#101827", "#14532d", "#4c1d95"]
}
```

## Notes

- The gauges show machine-wide CPU and RAM usage. The usage of the web app process itself is shown under **Web App usage**.
- Port `8082` on the host maps to port `8000` in the container.
- After changing application code, rebuild the image with `docker compose up -d --build`.