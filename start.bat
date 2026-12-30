@echo off
REM Demarrage HORS INTERNET (Windows) — Les Mondes de Luma
set HOST=127.0.0.1
set PORT=3000
echo Demarrage local hors Internet sur http://%HOST%:%PORT% ...
call npm start
