@echo off
cls

set "LOCAL_NODE=%~dp0.local-node\node-v20.19.0-win-x64\node.exe"
if not exist "%LOCAL_NODE%" set "LOCAL_NODE=%~dp0.local-node\node-v13.10.1-win-x64\node.exe"
if not exist "%LOCAL_NODE%" (
  echo [ERROR] node.exe not found in .local-node folder.
  pause
  exit /b 1
)

:start
"%LOCAL_NODE%" server.js
goto start
