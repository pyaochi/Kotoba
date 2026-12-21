@echo off
setlocal
cd /d "%~dp0"
title Kotoba - local preview

rem Prefer the Python launcher, then python, then python3.
py -3 --version >nul 2>nul
if not errorlevel 1 goto use_py
python --version >nul 2>nul
if not errorlevel 1 goto use_python
python3 --version >nul 2>nul
if not errorlevel 1 goto use_python3

echo.
echo   Python was not found on this computer.
echo   Opening index.html directly in your browser instead.
echo   Everything works except a few features that need http://localhost.
echo.
start "" "%~dp0index.html"
pause
exit /b 0

:use_py
py -3 serve.py %*
goto finished

:use_python
python serve.py %*
goto finished

:use_python3
python3 serve.py %*
goto finished

:finished
if errorlevel 1 (
  echo.
  echo   The local server stopped. Read the message above for details.
  pause
)
endlocal
