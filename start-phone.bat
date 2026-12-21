@echo off
setlocal
cd /d "%~dp0"
title Kotoba - phone access
set "LAN_IP="
for /f "delims=" %%i in ('powershell.exe -NoProfile -Command "Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -and $_.NetProfile.NetworkCategory -eq 'Private' -and $_.NetAdapter.PhysicalMediaType -match '802.11' } | Select-Object -First 1 -ExpandProperty IPv4Address | Select-Object -First 1 -ExpandProperty IPAddress"') do set "LAN_IP=%%i"
if not defined LAN_IP (
  echo Connect to a trusted Wi-Fi network with a Private profile first.
  pause
  exit /b 1
)
echo On your phone, join the same Wi-Fi and open the address below.
echo Keep this window open while studying. Other devices on this network can access the site.
call start-local.bat 8123 --host %LAN_IP% --no-open
