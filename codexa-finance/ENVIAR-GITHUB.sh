#!/bin/bash

clear

echo ""
echo "════════════════════════════════════════════"
echo "   🚀 ENVIAR PARA O GITHUB - Codexa Finance"
echo "════════════════════════════════════════════"
echo ""
echo "Este script vai fazer TUDO automaticamente!"
echo "Você só precisa responder 1 pergunta."
echo ""
read -p "Pressione ENTER para continuar..."

clear
echo ""
echo "════════════════════════════════════════════"
echo "   📝 INFORMAÇÃO NECESSÁRIA"
echo "════════════════════════════════════════════"
echo ""

while true; do
    read -p "Digite seu USUÁRIO do GitHub: " USUARIO
    
    if [ -z "$USUARIO" ]; then
        echo ""
        echo "❌ Você precisa digitar o usuário!"
        echo ""
    else
        break
    fi
done

echo ""
echo "════════════════════════════════════════════"
echo "   ✅ CONFIRMAÇÃO"
echo "════════════════════════════════════════════"
echo ""
echo "Seu repositório será criado em:"
echo "https://github.com/$USUARIO/codexa-finance"
echo ""
read -p "Está correto? (s/n): " CONFIRMA

if [ "$CONFIRMA" != "s" ] && [ "$CONFIRMA" != "S" ]; then
    exec "$0"
fi

clear
echo ""
echo "════════════════════════════════════════════"
echo "   🔄 PROCESSANDO..."
echo "════════════════════════════════════════════"
echo ""

echo "[1/7] Inicializando Git..."
if ! command -v git &> /dev/null; then
    echo "❌ ERRO: Git não está instalado!"
    echo ""
    echo "Instale com:"
    echo "  Mac: brew install git"
    echo "  Linux: sudo apt install git"
    echo ""
    exit 1
fi
git init > /dev/null 2>&1
echo "✅ Git inicializado!"
echo ""

echo "[2/7] Adicionando arquivos..."
git add . > /dev/null 2>&1
echo "✅ Arquivos adicionados!"
echo ""

echo "[3/7] Criando commit..."
git commit -m "🚀 Primeiro commit: Codexa Finance" > /dev/null 2>&1
echo "✅ Commit criado!"
echo ""

echo "[4/7] Configurando branch..."
git branch -M main > /dev/null 2>&1
echo "✅ Branch configurada!"
echo ""

echo "[5/7] Conectando com GitHub..."
git remote remove origin > /dev/null 2>&1
git remote add origin "https://github.com/$USUARIO/codexa-finance.git" > /dev/null 2>&1
echo "✅ Conectado!"
echo ""

echo "[6/7] Preparando para enviar..."
echo ""
echo "════════════════════════════════════════════"
echo "   🔐 AUTENTICAÇÃO NECESSÁRIA"
echo "════════════════════════════════════════════"
echo ""
echo "ATENÇÃO: Você vai precisar se autenticar!"
echo ""
echo "Username: $USUARIO"
echo "Password: USE SEU TOKEN (não a senha)"
echo ""
echo "⚠️  SE VOCÊ NÃO TEM UM TOKEN:"
echo ""
echo "1. Abra: https://github.com/settings/tokens"
echo "2. Clique em 'Generate new token (classic)'"
echo "3. Marque apenas 'repo'"
echo "4. Copie o token gerado"
echo "5. Cole aqui quando pedir password"
echo ""
read -p "Pressione ENTER para continuar..."

clear
echo ""
echo "════════════════════════════════════════════"
echo "   📤 ENVIANDO PARA O GITHUB..."
echo "════════════════════════════════════════════"
echo ""

git push -u origin main

if [ $? -ne 0 ]; then
    echo ""
    echo "════════════════════════════════════════════"
    echo "   ❌ ERRO AO ENVIAR"
    echo "════════════════════════════════════════════"
    echo ""
    echo "Possíveis causas:"
    echo ""
    echo "1. Repositório não existe no GitHub"
    echo "   → Crie em: https://github.com/new"
    echo ""
    echo "2. Usou senha ao invés do token"
    echo "   → Token: https://github.com/settings/tokens"
    echo ""
    echo "3. Nome de usuário errado"
    echo "   → Você digitou: $USUARIO"
    echo ""
    exit 1
fi

clear
echo ""
echo "════════════════════════════════════════════"
echo "   🎉 SUCESSO!"
echo "════════════════════════════════════════════"
echo ""
echo "✅ Projeto enviado para o GitHub!"
echo ""
echo "🔗 Acesse seu repositório:"
echo "   https://github.com/$USUARIO/codexa-finance"
echo ""
echo "════════════════════════════════════════════"
echo ""
