#!/usr/bin/env bash
# Сборка React-приложения и копирование ассетов в статику Django.
# Бэкенд Django не меняется: только перезаписываются
#   mysite/templates/index.html  (шейл React-приложения)
#   mysite/static/assets/*       (JS/CSS/картинки/шрифты сборки)
#
# Использование: ./scripts/copy-to-django.sh
set -euo pipefail

FRONTEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_DIR="$(dirname "$FRONTEND_DIR")"

echo "=> Установка зависимостей (если нужно)..."
npm ci --prefix "$FRONTEND_DIR"

echo "=> Сборка React-приложения (vite build)..."
npm run build --prefix "$FRONTEND_DIR"

DIST="$FRONTEND_DIR/dist"
TEMPLATE_DIR="$REPO_DIR/mysite/templates"
STATIC_ASSETS_DIR="$REPO_DIR/mysite/static/assets"

echo "=> Копирование шаблона index.html в Django..."
mkdir -p "$TEMPLATE_DIR"
cp "$DIST/index.html" "$TEMPLATE_DIR/index.html"

echo "=> Поправка путей к ассетам под Django STATIC_URL (/static/)..."
# Меняем только ссылки, начинающиеся с="/assets/ (src/href), чтобы не задвоить
# уже корректные "/static/assets/..." (например, у favicon).
sed -i 's#="/assets/#="/static/assets/#g' "$TEMPLATE_DIR/index.html"

echo "=> Копирование собранных ассетов (JS/CSS/картинки) в mysite/static/assets/..."
mkdir -p "$STATIC_ASSETS_DIR"
cp -r "$DIST/assets/." "$STATIC_ASSETS_DIR/"

# Шрифты из public/fonts -> dist/fonts -> static/assets/fonts (CSS ссылается на /static/assets/fonts/...)
if [ -d "$DIST/fonts" ]; then
  mkdir -p "$STATIC_ASSETS_DIR/fonts"
  cp -r "$DIST/fonts/." "$STATIC_ASSETS_DIR/fonts/"
fi

# Фавикон из public -> dist -> static/assets
if [ -f "$DIST/favicon.svg" ]; then cp "$DIST/favicon.svg" "$STATIC_ASSETS_DIR/"; fi

echo "=> Готово. Ассеты: $STATIC_ASSETS_DIR, шаблон: $TEMPLATE_DIR/index.html"
echo "   Перезапустите Django (collectstatic не требуется, файлы уже в static/)."