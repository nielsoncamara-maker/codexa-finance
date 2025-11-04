@echo off
chcp 65001 >nul
cls

echo.
echo ════════════════════════════════════════════
echo    🚀 ENVIAR PARA O GITHUB - Codexa Finance
echo ════════════════════════════════════════════
echo.
echo Este script vai fazer TUDO automaticamente!
echo Você só precisa responder 1 pergunta.
echo.
pause
cls

echo.
echo ════════════════════════════════════════════
echo    📝 INFORMAÇÃO NECESSÁRIA
echo ════════════════════════════════════════════
echo.

:ask_username
set /p USUARIO="Digite seu USUÁRIO do GitHub: "

if "%USUARIO%"=="" (
    echo.
    echo ❌ Você precisa digitar o usuário!
    echo.
    goto ask_username
)

echo.
echo ════════════════════════════════════════════
echo    ✅ CONFIRMAÇÃO
echo ════════════════════════════════════════════
echo.
echo Seu repositório será criado em:
echo https://github.com/%USUARIO%/codexa-finance
echo.
set /p CONFIRMA="Está correto? (s/n): "

if /i not "%CONFIRMA%"=="s" goto ask_username

cls
echo.
echo ════════════════════════════════════════════
echo    🔄 PROCESSANDO...
echo ════════════════════════════════════════════
echo.

echo [1/7] Inicializando Git...
git init >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERRO: Git não está instalado!
    echo.
    echo Instale em: https://git-scm.com/downloads
    echo.
    pause
    exit /b 1
)
echo ✅ Git inicializado!
echo.

echo [2/7] Adicionando arquivos...
git add . >nul 2>&1
echo ✅ Arquivos adicionados!
echo.

echo [3/7] Criando commit...
git commit -m "🚀 Primeiro commit: Codexa Finance" >nul 2>&1
echo ✅ Commit criado!
echo.

echo [4/7] Configurando branch...
git branch -M main >nul 2>&1
echo ✅ Branch configurada!
echo.

echo [5/7] Conectando com GitHub...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/%USUARIO%/codexa-finance.git >nul 2>&1
echo ✅ Conectado!
echo.

echo [6/7] Preparando para enviar...
echo.
echo ════════════════════════════════════════════
echo    🔐 AUTENTICAÇÃO NECESSÁRIA
echo ════════════════════════════════════════════
echo.
echo ATENÇÃO: Você vai precisar se autenticar!
echo.
echo Username: %USUARIO%
echo Password: USE SEU TOKEN (não a senha)
echo.
echo ⚠️  SE VOCÊ NÃO TEM UM TOKEN:
echo.
echo 1. Abra: https://github.com/settings/tokens
echo 2. Clique em "Generate new token (classic)"
echo 3. Marque apenas "repo"
echo 4. Copie o token gerado
echo 5. Cole aqui quando pedir password
echo.
pause

cls
echo.
echo ════════════════════════════════════════════
echo    📤 ENVIANDO PARA O GITHUB...
echo ════════════════════════════════════════════
echo.

git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ════════════════════════════════════════════
    echo    ❌ ERRO AO ENVIAR
    echo ════════════════════════════════════════════
    echo.
    echo Possíveis causas:
    echo.
    echo 1. Repositório não existe no GitHub
    echo    → Crie em: https://github.com/new
    echo.
    echo 2. Usou senha ao invés do token
    echo    → Token: https://github.com/settings/tokens
    echo.
    echo 3. Nome de usuário errado
    echo    → Você digitou: %USUARIO%
    echo.
    pause
    exit /b 1
)

cls
echo.
echo ════════════════════════════════════════════
echo    🎉 SUCESSO!
echo ════════════════════════════════════════════
echo.
echo ✅ Projeto enviado para o GitHub!
echo.
echo 🔗 Acesse seu repositório:
echo    https://github.com/%USUARIO%/codexa-finance
echo.
echo ════════════════════════════════════════════
echo.
pause
