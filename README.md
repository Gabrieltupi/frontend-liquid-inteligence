# 🏠 Liquid Location Intelligence - Frontend

## 📋 Sobre o Projeto

Frontend da **Liquid Location Intelligence** - Interface React para análise de localizações brasileiras com dados geográficos, econômicos e climáticos.

## 🚀 Tecnologias

- **React 19** + **Vite** + **Context API**
- **Axios** para chamadas HTTP
- **React Router DOM** para navegação
- **React Hook Form** para formulários
- **React Hot Toast** para notificações
- **React Icons** para ícones

## 🎯 Funcionalidades

- 🔐 **Autenticação** (Login/Registro)
- 🏠 **Dashboard** com busca de localização
- 📊 **Análise completa** (geográfica, econômica, climática)
- 📱 **Interface responsiva**
- 🔄 **Integração com backend** AWS

## 🚀 Execução

### **Instalação**
```bash
npm install
```

### **Desenvolvimento**
```bash
npm run dev
```

### **Build**
```bash
npm run build
```

### **Preview**
```bash
npm run preview
```

## 🔗 Integração

O frontend consome automaticamente a API backend:
- **URL**: `https://y8a1kr1ku9.execute-api.us-east-1.amazonaws.com/dev`
- **Autenticação**: JWT Bearer Token
- **Endpoints**: `/api/auth/*`, `/api/location/*`, `/health`

## 📁 Estrutura

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   └── Loading.jsx
├── pages/              # Páginas da aplicação
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   └── Results.jsx
├── services/           # Serviços de API
│   ├── api.js
│   └── auth.js
├── context/           # Context API
│   └── AuthContext.jsx
└── styles/           # Estilos CSS
    ├── globals.css
    ├── variables.css
    └── animations.css
```

## 🎯 Uso

1. **Registrar** novo usuário
2. **Fazer login** com credenciais
3. **Buscar localização** (CEP, cidade, bairro)
4. **Visualizar análise** completa
5. **Logout** quando necessário

---

**Status**: ✅ **Frontend 100% funcional e integrado**