# 🚀 COMO SUBIR NO GITHUB - Guia Simples

## 📌 VOCÊ VAI PRECISAR DE:

1. ✅ Conta no GitHub (crie em: https://github.com)
2. ✅ Git instalado no seu computador
3. ✅ Este projeto baixado e extraído

---

## 🎯 PASSO 1: Instalar o Git

### Windows:
1. Baixe: https://git-scm.com/download/win
2. Instale clicando em "Next" até o fim
3. Pronto!

### Mac:
```bash
brew install git
```

### Linux:
```bash
sudo apt install git
```

**Verificar se instalou:**
```bash
git --version
```

Se aparecer a versão, está instalado! ✅

---

## 🎯 PASSO 2: Criar o Repositório no GitHub

1. Entre no GitHub: https://github.com

2. Clique no botão **"+"** no canto superior direito

3. Clique em **"New repository"**

4. Preencha:
   - **Repository name**: `codexa-finance`
   - **Description**: (deixe em branco ou escreva algo)
   - **Public** ou **Private**: escolha o que quiser
   - ⚠️ **IMPORTANTE**: NÃO marque nenhuma caixinha!

5. Clique em **"Create repository"**

6. **Deixe essa página aberta!**

---

## 🎯 PASSO 3: Preparar o Projeto

1. Extraia o arquivo `codexa-finance-completo.zip`

2. Abra o **Terminal** (ou **Prompt de Comando** no Windows) na pasta do projeto

**Como abrir o terminal na pasta:**

- **Windows**: Clique direito na pasta → "Abrir no Terminal" ou "Git Bash Here"
- **Mac/Linux**: Clique direito → "Abrir no Terminal"

Ou digite:
```bash
cd caminho/para/codexa-finance
```

---

## 🎯 PASSO 4: Enviar para o GitHub

**Copie e cole esses comandos, UM POR VEZ:**

```bash
git init
```
*(Aperte Enter e aguarde)*

```bash
git add .
```
*(Aperte Enter e aguarde)*

```bash
git commit -m "Primeiro commit"
```
*(Aperte Enter e aguarde)*

```bash
git branch -M main
```
*(Aperte Enter e aguarde)*

**Agora o mais importante:**

Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub:

```bash
git remote add origin https://github.com/SEU-USUARIO/codexa-finance.git
```

**Exemplo:** Se seu usuário é `joaosilva`, fica:
```bash
git remote add origin https://github.com/joaosilva/codexa-finance.git
```

```bash
git push -u origin main
```

---

## 🔐 PASSO 5: Autenticar

Quando pedir usuário e senha:

```
Username: seu-usuario-do-github
Password: [aqui você vai colar um token]
```

### Como criar o Token:

1. No GitHub, clique na sua foto (canto superior direito)

2. **Settings** → **Developer settings** (lá embaixo)

3. **Personal access tokens** → **Tokens (classic)**

4. **Generate new token (classic)**

5. Nome: `Codexa Finance`

6. Marque APENAS: **✅ repo**

7. Role até o fim e clique em **Generate token**

8. **COPIE O TOKEN QUE APARECEU!** (ele só aparece UMA VEZ)

9. Volte no terminal e **COLE O TOKEN** quando pedir password

---

## ✅ PASSO 6: Verificar

Acesse: `https://github.com/SEU-USUARIO/codexa-finance`

**Pronto! Seu projeto está no GitHub!** 🎉

---

## 🆘 PROBLEMAS COMUNS

### "git: command not found"
**Problema:** Git não está instalado  
**Solução:** Volte no PASSO 1

### "repository not found"
**Problema:** O repositório não existe ou o nome está errado  
**Solução:** Verifique se criou o repositório no GitHub (PASSO 2)

### "Authentication failed"
**Problema:** Senha errada ou não usou o token  
**Solução:** Use o TOKEN, não a senha do GitHub (PASSO 5)

### "remote origin already exists"
**Problema:** Já tinha tentado antes  
**Solução:** 
```bash
git remote remove origin
```
Depois volte no PASSO 4, na parte do `git remote add origin`

---

## 📝 RESUMO RÁPIDO

```bash
# 1. Entrar na pasta
cd codexa-finance

# 2. Iniciar Git
git init

# 3. Adicionar arquivos
git add .

# 4. Fazer commit
git commit -m "Primeiro commit"

# 5. Configurar branch
git branch -M main

# 6. Conectar com GitHub (SUBSTITUA SEU-USUARIO!)
git remote add origin https://github.com/SEU-USUARIO/codexa-finance.git

# 7. Enviar
git push -u origin main
```

---

## 🎥 PRECISA DE AJUDA VISUAL?

Procure no YouTube: "como subir projeto no github"

Recomendo esse canal: [Código Fonte TV](https://www.youtube.com/@codigofontetv)

---

## ❓ AINDA TEM DÚVIDAS?

Me pergunte! Estou aqui para ajudar! 😊

---

**Feito com 💙 e 💜 pela Codexa**
