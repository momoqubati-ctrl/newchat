@echo off
cls

set "LOCAL_NODE=%~dp0.local-node\current\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v24.15.0-win-x64\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v22.22.2-win-x64\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v20.20.2-win-x64\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v20.19.0-win-x64\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v13.10.1-win-x64\node.exe"

:start
if exist "%LOCAL_NODE%" (
  "%LOCAL_NODE%" server.js
) else (
  where node >nul 2>nul
  if errorlevel 1 (
    echo [ERROR] Node.js was not found.
    echo Install Node.js and make sure the ^`node^` command works in Command Prompt,
    echo or place a portable Node build under .local-node.
    pause
    exit /b 1
  )
  node server.js
)
goto start
