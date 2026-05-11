# Cifra de César - Projeto Completo

Aplicação fullstack para criptografia e descriptografia usando a Cifra de César com chaves de uso único.

## Estrutura do Projeto

```
cesar-cipher/
├── backend/           # Servidor Node.js + Express
│   ├── package.json
│   ├── server.js      # API principal
│   ├── database.js    # SQLite com better-sqlite3
│   ├── auth.js        # JWT authentication
│   └── cipher.js      # Lógica da Cifra de César
│
└── frontend/          # React + Vite
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api/axios.js
        ├── context/AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   └── Toast.jsx
        └── pages/
            ├── Login.jsx
            ├── Register.jsx
            ├── Encrypt.jsx
            └── Decrypt.jsx
```

## Como Executar

### 1. Backend (Porta 3001)

```bash
cd backend
npm install
npm run dev
```

O backend estará disponível em `http://localhost:3001`

### 2. Frontend (Porta 5173)

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## Funcionalidades

- **Registro/Login**: Autenticação com JWT (token expira em 4h)
- **Criptografar**: Cifra de César com passo personalizável (a-z, 0-9)
- **Descriptografar**: Usando hash único gerado na criptografia
- **Chave de uso único**: Cada hash pode ser usado apenas uma vez
- **Interface moderna**: Dark theme com gradientes e animações

## Tecnologias

| Backend | Frontend |
|---------|----------|
| Express | React |
| better-sqlite3 | Vite |
| bcryptjs | Framer Motion |
| jsonwebtoken | React Router |
| cors | Axios |