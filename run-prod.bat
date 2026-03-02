@echo off
echo ========================================
echo      Site Mazal - Producao
echo ========================================
echo.

cd /d "%~dp0"

echo Verificando se as dependencias estao instaladas...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
    if errorlevel 1 (
        echo Erro ao instalar dependencias!
        pause
        exit /b 1
    )
)

echo.
echo Fazendo build do projeto...
npm run build
if errorlevel 1 (
    echo Erro no build do projeto!
    pause
    exit /b 1
)

echo.
echo Build concluido com sucesso!
echo.
echo Iniciando servidor de producao...
echo.
echo O site estara disponivel em: http://localhost:3000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

npm run start

pause