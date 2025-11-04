# 🚀 GUIA RÁPIDO DE DEPLOY NO RENDER

## ⚡ Passos Rápidos (5 minutos)

### 1. MongoDB Atlas (Banco de Dados - GRÁTIS)
1. Acesse: https://www.mongodb.com/cloud/atlas
2. Crie conta gratuita
3. Crie novo Cluster (M0 - FREE)
4. Adicione usuário em "Database Access"
5. Configure rede em "Network Access" → Add IP → 0.0.0.0/0
6. Copie a Connection String: `mongodb+srv://usuario:senha@cluster.mongodb.net/codexa-finance`

### 2. Render (Hospedagem - GRÁTIS)
1. Acesse: https://render.com
2. Crie conta (use GitHub para facilitar)
3. Conecte seu repositório GitHub

### 3. Deploy do Backend
1. No Render → "New +" → "Web Service"
2. Selecione o repositório
3. Configure:
   ```
   Name: codexa-finance-backend
   Environment: Node
   Build Command: cd backend && npm install
   Start Command: cd backend && npm start
   ```
4. Adicione Environment Variables:
   ```
   MONGODB_URI = sua-connection-string-do-atlas
   JWT_SECRET = sua-chave-secreta-forte-aqui-123456
   PORT = 5000
   NODE_ENV = production
   ```
5. Clique em "Create Web Service"
6. ⏳ Aguarde o deploy (~5 min)
7. ✅ Copie a URL: `https://codexa-finance-backend.onrender.com`

### 4. Deploy do Frontend
1. No Render → "New +" → "Static Site"
2. Selecione o repositório
3. Configure:
   ```
   Name: codexa-finance-frontend
   Build Command: cd frontend && npm install && npm run build
   Publish Directory: frontend/dist
   ```
4. Adicione Environment Variable:
   ```
   VITE_API_URL = https://codexa-finance-backend.onrender.com/api
   ```
5. Clique em "Create Static Site"
6. ⏳ Aguarde o deploy (~3 min)
7. ✅ Seu site está no ar! 🎉

## 🎯 URLs Finais

- **Frontend**: `https://codexa-finance-frontend.onrender.com`
- **Backend API**: `https://codexa-finance-backend.onrender.com`

## ⚠️ IMPORTANTE

### Free Tier do Render
- Serviços gratuitos "dormem" após 15 min de inatividade
- Primeiro acesso pode demorar ~30 segundos para "acordar"
- Perfeito para demonstrações e portfólio!

### Para Produção Real
- Considere planos pagos do Render (a partir de $7/mês)
- Ou use: Vercel (frontend) + Railway/Fly.io (backend)

## 🔧 Solução de Problemas

### Backend não responde?
1. Verifique logs no Render Dashboard
2. Confirme MONGODB_URI está correto
3. Teste a API: `https://seu-backend.onrender.com/`

### Frontend não conecta ao backend?
1. Verifique VITE_API_URL
2. Deve incluir `/api` no final
3. Aguarde backend "acordar" se estava inativo

### Erro de CORS?
- O backend já tem CORS configurado
- Se persistir, adicione origem específica no backend

## 📱 Próximos Passos

1. ✅ Teste criar uma conta
2. ✅ Adicione algumas transações
3. ✅ Explore o dashboard
4. ✅ Compartilhe com amigos!

## 🎨 Customização

Para usar seu próprio domínio:
1. Render → Settings → Custom Domain
2. Adicione seu domínio
3. Configure DNS conforme instruções

---

**Pronto! Seu sistema está no ar! 🚀**

Problemas? Consulte o README.md completo.
