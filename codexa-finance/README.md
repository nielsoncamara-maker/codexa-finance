# 🚀 Codexa Finance - Sistema de Gestão Financeira

Sistema completo de gestão financeira pessoal desenvolvido com **React**, **Node.js**, **Express** e **MongoDB**. 

![Codexa Finance](https://img.shields.io/badge/Status-Produção-green) ![React](https://img.shields.io/badge/React-18.2-blue) ![Node.js](https://img.shields.io/badge/Node.js-20+-green)

## ✨ Funcionalidades

- ✅ **Autenticação completa** (Login, Registro, JWT)
- ✅ **Dashboard interativo** com gráficos e estatísticas
- ✅ **Gestão de transações** (Receitas e Despesas)
- ✅ **Categorização inteligente**
- ✅ **Relatórios visuais** (gráficos de linha, pizza, barras)
- ✅ **Suporte para 2 usuários** simultâneos
- ✅ **100% Responsivo** (Mobile, Tablet, Desktop)
- ✅ **Interface moderna** com Tailwind CSS
- ✅ **API RESTful** completa
- ✅ **Segurança** com criptografia e validações

## 🛠️ Tecnologias

### Backend
- Node.js 20+
- Express.js
- MongoDB + Mongoose
- JWT (autenticação)
- Bcrypt (criptografia)
- Express Validator

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- React Router DOM
- Recharts (gráficos)
- Axios
- Lucide React (ícones)
- Date-fns

## 📋 Pré-requisitos

- Node.js 20 ou superior
- MongoDB (local ou Atlas)
- NPM ou Yarn
- Git

## 🚀 Instalação Local

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd codexa-finance
```

### 2. Configure o Backend

```bash
cd backend
npm install

# Crie o arquivo .env
cp .env.example .env

# Edite o .env com suas configurações
# MONGODB_URI=mongodb://localhost:27017/codexa-finance
# JWT_SECRET=sua-chave-secreta-aqui
# PORT=5000
```

### 3. Configure o Frontend

```bash
cd ../frontend
npm install

# Crie o arquivo .env (opcional para desenvolvimento local)
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 4. Inicie o MongoDB

```bash
# Se estiver usando MongoDB local
mongod
```

### 5. Inicie o projeto

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Servidor rodando em http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Aplicação rodando em http://localhost:3000
```

## 🌐 Deploy no Render

### Opção 1: Deploy Automático (Recomendado)

1. **Crie conta no Render** (gratuito): https://render.com
2. **Conecte seu repositório GitHub**
3. **Clique em "New Blueprint"**
4. **Selecione o arquivo `render.yaml`**
5. **Configure as variáveis de ambiente**:
   - `MONGODB_URI`: Sua string de conexão do MongoDB Atlas
   - `JWT_SECRET`: Uma chave secreta forte
6. **Deploy automático!** ✨

### Opção 2: Deploy Manual

#### Backend:
1. No Render, clique em "New +" → "Web Service"
2. Conecte o repositório
3. Configure:
   - **Name**: codexa-finance-backend
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**:
     - `MONGODB_URI`: sua connection string
     - `JWT_SECRET`: chave secreta
     - `PORT`: 5000

#### Frontend:
1. No Render, clique em "New +" → "Static Site"
2. Conecte o repositório
3. Configure:
   - **Name**: codexa-finance-frontend
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
   - **Environment Variables**:
     - `VITE_API_URL`: URL da sua API (ex: https://codexa-finance-backend.onrender.com/api)

### MongoDB Atlas (Banco de dados gratuito)

1. Crie conta em: https://www.mongodb.com/cloud/atlas
2. Crie um cluster gratuito
3. Adicione um usuário do banco de dados
4. Configure Network Access (0.0.0.0/0 para aceitar de qualquer lugar)
5. Copie a connection string
6. Cole no `MONGODB_URI` do Render

## 📁 Estrutura do Projeto

```
codexa-finance/
├── backend/
│   ├── src/
│   │   ├── models/        # Modelos do MongoDB
│   │   ├── routes/        # Rotas da API
│   │   ├── middleware/    # Middlewares (auth, etc)
│   │   └── server.js      # Servidor Express
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas
│   │   ├── context/       # Context API
│   │   ├── services/      # Serviços (API)
│   │   ├── App.jsx        # App principal
│   │   └── main.jsx       # Entry point
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── render.yaml            # Configuração Render
└── README.md
```

## 🔐 Segurança

- ✅ Senhas criptografadas com Bcrypt
- ✅ Autenticação JWT com expiração
- ✅ Validação de dados no backend
- ✅ Proteção contra SQL Injection
- ✅ CORS configurado
- ✅ Headers de segurança

## 📱 Responsividade

O sistema é totalmente responsivo e funciona perfeitamente em:

- 📱 **Mobile** (320px+)
- 📱 **Tablet** (768px+)
- 💻 **Desktop** (1024px+)
- 🖥️ **Large Desktop** (1440px+)

## 🎨 Identidade Visual

**Cores principais:**
- Azul Codexa: `#5B9FFF`
- Roxo Codexa: `#A78BFA`
- Gradientes entre azul e roxo

**Tipografia:**
- Fonte: Inter (Google Fonts)

## 🐛 Problemas Comuns

### Backend não conecta ao MongoDB
```bash
# Verifique se o MongoDB está rodando
mongod --version

# Verifique a string de conexão no .env
MONGODB_URI=mongodb://localhost:27017/codexa-finance
```

### Frontend não conecta ao Backend
```bash
# Verifique se a API_URL está correta
# frontend/.env
VITE_API_URL=http://localhost:5000/api
```

### Erro de CORS
```javascript
// backend/src/server.js já tem CORS configurado
// Se ainda tiver problemas, adicione sua origem específica:
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

## 📚 API Endpoints

### Autenticação
- `POST /api/auth/register` - Criar conta
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Dados do usuário
- `PATCH /api/auth/me` - Atualizar perfil

### Transações
- `GET /api/transactions` - Listar todas
- `POST /api/transactions` - Criar nova
- `GET /api/transactions/:id` - Buscar específica
- `PATCH /api/transactions/:id` - Atualizar
- `DELETE /api/transactions/:id` - Deletar

### Categorias
- `GET /api/categories` - Listar todas
- `POST /api/categories` - Criar nova
- `PATCH /api/categories/:id` - Atualizar
- `DELETE /api/categories/:id` - Deletar

### Dashboard
- `GET /api/dashboard/summary` - Resumo financeiro
- `GET /api/dashboard/monthly-history` - Histórico mensal
- `GET /api/dashboard/expenses-by-category` - Gastos por categoria
- `GET /api/dashboard/recent-transactions` - Transações recentes

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

**Codexa** - Sistema desenvolvido com 💙 e 💜

---

## 🎯 Próximas Features

- [ ] Metas financeiras
- [ ] Notificações
- [ ] Exportar relatórios PDF
- [ ] Integração com Open Banking
- [ ] App mobile nativo
- [ ] Dark mode

## 📞 Suporte

Para dúvidas e suporte:
- 📧 Email: suporte@codexa.com
- 💬 Discord: [Link do servidor]
- 📱 WhatsApp: (XX) XXXXX-XXXX

---

**Feito com ❤️ pela equipe Codexa**
