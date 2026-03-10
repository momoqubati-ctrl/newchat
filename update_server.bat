@echo off
echo Pulling latest changes from GitHub...
git pull origin main

echo Installing/updating dependencies...
npm install
npm update

echo Restarting server with PM2...
pm2 restart alhawia

echo Server updated and restarted successfully!
pause