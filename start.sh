#!/usr/bin/env bash
# Demarrage HORS INTERNET (Debian 13) — Les Mondes de Luma
set -euo pipefail

export HOST="${HOST:-127.0.0.1}"
export PORT="${PORT:-3000}"
echo "Demarrage local hors Internet sur http://${HOST}:${PORT} ..."
exec npm start
