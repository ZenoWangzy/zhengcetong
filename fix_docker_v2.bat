@echo off
echo ========================================================
echo Docker Repair Tool V2 - Deep Fix
echo ========================================================
echo.
echo 1. Enabling Virtual Machine Platform...
dism /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
echo.
echo 2. Enabling Windows Subsystem for Linux...
dism /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
echo.
echo 3. Setting Hypervisor Launch Type to AUTO...
bcdedit /set hypervisorlaunchtype auto
echo.
echo 4. Setting WSL default version to 2...
wsl --set-default-version 2
echo.
echo ========================================================
echo Operations completed.
echo IMPORTANT: You MUST RESTART your computer now.
echo After restart, Docker should work.
echo ========================================================
pause
