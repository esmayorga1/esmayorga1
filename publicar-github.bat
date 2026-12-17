@echo off
chcp 65001 >nul
title Publicar Hoja de Vida en GitHub Pages
cd /d "%~dp0"

echo ============================================================
echo   PUBLICAR HOJA DE VIDA EN GITHUB PAGES
echo ============================================================
echo.

echo [1/4] Verificando que el proyecto compile sin errores...
set GITHUB_PAGES=true
set BASE_PATH=/esmayorga1
call npm run build
if %errorlevel% neq 0 (
  echo.
  echo [ERROR] Fallo la compilacion. Corrige el error antes de publicar.
  pause
  exit /b 1
)

echo.
echo [2/4] Revisando cambios en Git...
git status --short
echo.

set "COMMIT_MSG="
set /p COMMIT_MSG="Escribe un mensaje breve para el commit (o Enter para usar uno automatico): "
if "%COMMIT_MSG%"=="" set "COMMIT_MSG=chore: actualizar hoja de vida"

echo.
echo [3/4] Guardando cambios locales...
git add -A
git diff --cached --quiet
if %errorlevel% neq 0 (
  git commit -m "%COMMIT_MSG%"
  if %errorlevel% neq 0 (
    echo [ERROR] No se pudo crear el commit.
    pause
    exit /b 1
  )
) else (
  echo [INFO] No habia cambios nuevos sin guardar; se subiran los commits pendientes.
)

echo.
echo [4/4] Subiendo a GitHub (origin main)...
git push origin main
if %errorlevel% neq 0 (
  echo.
  echo [ERROR] Fallo git push. Revisa tu conexion o permisos SSH/GitHub.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo   PUBLICACION ENVIADA CON EXITO
echo   GitHub Actions construira y publicara en ~1 minuto en:
echo   https://esmayorga1.github.io/esmayorga1/
echo   (Revisa el progreso en la pestana Actions de tu repo)
echo ============================================================
echo.
pause
