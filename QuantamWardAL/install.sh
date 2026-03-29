#!/usr/bin/env bash
# QuantamWard Assessment Lab: local installer (Docker)
set -euo pipefail

REPO_RAW="${QW_REPO_RAW:-https://raw.githubusercontent.com/QuantamWard/QuantamWardAL/main}"

echo "QuantamWard Assessment Lab: checking environment..."

if ! command -v docker >/dev/null 2>&1; then
  echo "Error: Docker is not installed or not in PATH."
  echo "Install Docker Desktop (macOS/Windows) or Docker Engine (Linux), then re-run."
  exit 1
fi

if docker compose version >/dev/null 2>&1; then
  DC="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  DC="docker-compose"
else
  echo "Error: docker compose plugin or docker-compose not found."
  exit 1
fi

echo "Downloading configuration files from repository..."
curl -fsSL "${REPO_RAW}/docker-compose.yml" -o docker-compose.yml
if [ ! -f .env ]; then
  curl -fsSL "${REPO_RAW}/.env.example" -o .env
  echo ""
  echo "Created .env from template. Edit .env and set at least one LLM-related variable before use."
else
  echo ".env already exists; leaving it unchanged."
fi

mkdir -p public
curl -fsSL "${REPO_RAW}/public/index.html" -o public/index.html 2>/dev/null || true

echo ""
echo "Starting services..."
$DC up -d

echo ""
echo "Done. Open http://localhost:8080 for the lab status page."
echo "Configure API keys in .env, then run: $DC up -d"
