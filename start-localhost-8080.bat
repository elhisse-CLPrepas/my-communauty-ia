@echo off
cd /d "%~dp0"
echo Starting local server on http://127.0.0.1:8080/
echo Keep this window open while testing the website.
echo Press Ctrl+C to stop.
echo.
"C:\xampp\php\php.exe" -S 127.0.0.1:8080 -t .
pause
