#!/bin/bash

# اعتبارسنجی Compose
docker compose config

# ساخت مجدد Image و اجرای برنامه
docker compose up -d --build

# بررسی وضعیت کانتینر
docker compose ps

# بررسی لاگ‌ها
docker compose logs --tail=50 app

# تست Health
curl -f http://localhost:8082/health

# تست Metrics
curl -f http://localhost:8082/api/metrics

# تست صفحه اصلی
curl -I http://localhost:8082/
