@echo off
title Block-Box Launcher
color 0A
echo.
echo  ============================================
echo       Block-Box  -  App Launcher
echo  ============================================
echo.

:: ── Set project root ──
set "ROOT=e:\Blockchain"

:: ── 1. Start Hardhat Node ──
echo  [1/4] Starting Hardhat local blockchain...
start "Hardhat Node" cmd /k "cd /d %ROOT% && npx hardhat node"

:: Wait for the node to boot up
echo        Waiting for node to start...
timeout /t 5 /nobreak >nul

:: ── 2. Deploy Smart Contract ──
echo  [2/4] Deploying smart contract...
cd /d %ROOT%
for /f "tokens=4" %%A in ('npx hardhat run scripts/deploy.js --network localhost 2^>^&1 ^| findstr /i "deployed to:"') do (
    set "CONTRACT_ADDR=%%A"
)

if defined CONTRACT_ADDR (
    echo        Contract deployed to: %CONTRACT_ADDR%
    :: Update the contract address in App.js automatically
    powershell -Command "(Get-Content '%ROOT%\client\src\App.js') -replace 'let contractAddress = \"0x[a-fA-F0-9]+\"', 'let contractAddress = \"%CONTRACT_ADDR%\"' | Set-Content '%ROOT%\client\src\App.js'"
    echo        App.js updated with new contract address.
) else (
    echo        WARNING: Could not detect contract address. Check App.js manually.
)

:: ── 3. Start PHP Backend ──
echo  [3/4] Starting PHP authentication server...
start "PHP Server" cmd /k "cd /d %ROOT%\server && php -S localhost:8000"
timeout /t 2 /nobreak >nul

:: ── 4. Start React Frontend ──
echo  [4/4] Starting React frontend...
start "React App" cmd /k "cd /d %ROOT%\client && npm start"

echo.
echo  ============================================
echo       All services started!
echo  ============================================
echo.
echo   Hardhat Node   :  http://127.0.0.1:8545
echo   PHP Backend    :  http://localhost:8000
echo   React Frontend :  http://localhost:3001
echo.
echo   Close this window when done. To stop
echo   everything, close all four terminals.
echo  ============================================
echo.
pause
