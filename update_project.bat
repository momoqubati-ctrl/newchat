@echo off
echo Updating project from GitHub...
git pull origin main

echo Updating npm dependencies...
npm update

echo Project updated successfully!
pause