@echo off
setlocal
cd /d "%~dp0"
title Cipher Esports - Local Server
if not exist "package.json" (
 echo ERROR: Put this file next to package.json in the cipher-esports folder.
 pause
 exit /b 1
)
where node >nul 2>&1
if errorlevel 1 (
 echo Node.js LTS is required: https://nodejs.org/
 pause
 exit /b 1
)
where npm.cmd >nul 2>&1
if errorlevel 1 (
 echo npm not found. Reinstall Node.js LTS.
 pause
 exit /b 1
)
if not exist ".env.local" if exist ".env.example" (
 copy /y ".env.example" ".env.local" >nul
 echo Supabase settings are blank. Public UI works; login and saved forms need configuration.
)
if not exist "node_modules\next\package.json" (
 echo Installing project dependencies. This can take several minutes on first launch.
 call npm.cmd install
 if errorlevel 1 (
  echo Dependency installation failed. Read the error above.
  pause
  exit /b 1
 )
)
echo.
echo Starting Cipher Esports...
echo Open http://localhost:3000 after the server says Ready.
echo Keep this window open while using the website.
echo.
call npm.cmd run dev
if errorlevel 1 echo The server stopped with an error. See details above.
pause
