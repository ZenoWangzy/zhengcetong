@echo off
echo ========================================================
echo Docker Repair Tool - Enabling Windows Features
echo ========================================================
echo.
echo Installing VirtualMachinePlatform...
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
echo.
echo Installing Microsoft-Windows-Subsystem-Linux...
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
echo.
echo ========================================================
echo Operations completed. 
echo Please RESTART your computer manually now.
echo ========================================================
pause
