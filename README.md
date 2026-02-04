# Arena Gladiator

Jogo multiplayer desenvolvido com MySys Game SDK.

## Desenvolvimento

```bash
# Instalar dependencias
npm install

# Configurar ambiente
cp .env.example .env
# Editar .env com as credenciais do games-admin

# Rodar migracoes (primeira vez)
npm run db:push

# Iniciar desenvolvimento
npm run dev
```

## Estrutura

- `src/client/` - Frontend React + Vite + Socket.IO
- `src/server/` - Backend Node.js + Express + Socket.IO + Prisma
- `src/shared/` - Tipos e constantes compartilhados

## Autenticacao

O login e integrado com o Portal (games-admin) via Google OAuth.
Os usuarios fazem login uma vez no portal e podem jogar qualquer jogo.
