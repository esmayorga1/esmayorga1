@echo off
chcp 65001 >nul
title Hoja de Vida - Edison Mayorga (Astro)
cd /d "%~dp0"

echo ============================================================
echo   HOJA DE VIDA INTERACTIVA - EDISON MAYORGA
echo ============================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] No se encontro Node.js instalado en este equipo.
  echo Descargalo desde https://nodejs.org y vuelve a intentarlo.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [INFO] Instalando dependencias por primera vez...
  call npm install
  if %errorlevel% neq 0 (
    echo [ERROR] Fallo la instalacion de dependencias.
    pause
    exit /b 1
  )
)

echo [INFO] Iniciando servidor local...
echo.
echo   - Portafolio Web:  http://localhost:4321
echo   - Version CV ATS:  http://localhost:4321/cv-ats
echo.
echo Se abrira automaticamente en tu navegador.
echo Presiona Ctrl + C o cierra esta ventana para detenerlo.
echo ============================================================
echo.

call npx astro dev --port 4321 --open

if %errorlevel% neq 0 (
  echo.
  echo [ERROR] El servidor se detuvo con un error.
  pause
)
