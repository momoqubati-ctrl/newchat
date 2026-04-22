@echo off
cls

set "NODE_DIR=%~dp0.local-node\current"
if not exist "%NODE_DIR%\node.exe" set "NODE_DIR=%~dp0.local-node\node-v24.15.0-win-x64"
if not exist "%NODE_DIR%\node.exe" set "NODE_DIR=%~dp0.local-node\node-v22.22.2-win-x64"
if not exist "%NODE_DIR%\node.exe" set "NODE_DIR=%~dp0.local-node\node-v20.20.2-win-x64"
if not exist "%NODE_DIR%\node.exe" set "NODE_DIR=%~dp0.local-node\node-v20.19.0-win-x64"
if not exist "%NODE_DIR%\node.exe" set "NODE_DIR=%~dp0.local-node\node-v13.10.1-win-x64"

if exist "%NODE_DIR%\node.exe" (
  set "PATH=%NODE_DIR%;%PATH%"
  call "%NODE_DIR%\npm.cmd" install
  pause
  exit /b %errorlevel%
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found.
  echo Put portable Node.js inside .local-node first, then run this file again.
  pause
  exit /b 1
)

npm install
pause
