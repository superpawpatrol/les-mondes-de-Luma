@echo off
REM Installation CONNECTEE A INTERNET (Windows) — Les Mondes de Luma
echo [1/4] Installation verrouillee des dependances (npm ci)...
call npm ci
if errorlevel 1 exit /b 1

echo [2/4] Verification de Phaser 4...
call npm ls phaser
if errorlevel 1 exit /b 1

echo [3/4] Verification TypeScript strict...
call npm run typecheck
if errorlevel 1 exit /b 1

echo [4/4] Compilation du build local...
call npm run build
if errorlevel 1 exit /b 1

echo Installation terminee. Vous pouvez couper Internet et lancer start.bat.
