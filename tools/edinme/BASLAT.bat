@echo off
chcp 65001 >nul
setlocal
set "AKIS_PS1=%~dp0edinme.ps1"
if not exist "%AKIS_PS1%" (
  echo edinme.ps1 bulunamadi: "%AKIS_PS1%"
  echo Zip dosyasini eksiksiz acin; BASLAT.bat ile edinme.ps1 ayni klasorde olmali.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%AKIS_PS1%"
if errorlevel 1 pause
endlocal
