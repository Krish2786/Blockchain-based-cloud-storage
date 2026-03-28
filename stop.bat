@echo off
title Block-Box Stopper
color 0C
echo.
echo  ============================================
echo       Block-Box  -  Stopping All Services
echo  ============================================
echo.

echo  [1/3] Stopping Hardhat Node...
taskkill /FI "WINDOWTITLE eq Hardhat Node*" /F >nul 2>&1

echo  [2/3] Stopping PHP Server...
taskkill /FI "WINDOWTITLE eq PHP Server*" /F >nul 2>&1

echo  [3/3] Stopping React App...
taskkill /FI "WINDOWTITLE eq React App*" /F >nul 2>&1

:: Also kill any lingering processes on the ports
for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":8545 " ^| findstr "LISTENING"') do taskkill /PID %%A /F >nul 2>&1
for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":8000 " ^| findstr "LISTENING"') do taskkill /PID %%A /F >nul 2>&1
for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":3001 " ^| findstr "LISTENING"') do taskkill /PID %%A /F >nul 2>&1
for /f "tokens=5" %%A in ('netstat -ano ^| findstr ":3000 " ^| findstr "LISTENING"') do taskkill /PID %%A /F >nul 2>&1

echo.
echo  ============================================
echo       All services stopped!
echo  ============================================
echo.
pause
