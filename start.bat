@echo off
REM Starts the Contact Group Platform server and a public Cloudflare tunnel.
cd /d "%~dp0"

echo Starting platform server on http://localhost:3000 ...
start "Contact Group Server" cmd /c "node server.js"

timeout /t 3 /nobreak >nul

echo Starting public tunnel (watch this window for the https://...trycloudflare.com URL) ...
cloudflared.exe tunnel --url http://localhost:3000 --no-autoupdate
