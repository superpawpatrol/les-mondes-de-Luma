#!/usr/bin/env bash
# Installation CONNECTEE A INTERNET (Debian 13) — Les Mondes de Luma
set -euo pipefail

echo "[1/4] Installation verrouillee des dependances (npm ci)..."
npm ci

echo "[2/4] Verification de Phaser 4..."
npm ls phaser

echo "[3/4] Verification TypeScript strict..."
npm run typecheck

echo "[4/4] Compilation du build local..."
npm run build

echo "Installation terminee. Vous pouvez couper Internet et lancer ./start.sh."
