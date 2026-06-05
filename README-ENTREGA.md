# Chronos Pomodoro — Autenticação Real (Prática 03)

## O que foi implementado

### Backend (`pomodoro-api`)
- **Cadastro** (`POST /auth/register`): cria conta com nome, e-mail e senha. A senha nunca é armazenada em texto puro — usa **bcryptjs** com 12 rounds.
- **Login** (`POST /auth/login`): valida credenciais e retorna um **JWT** com validade de 7 dias.
- **Recuperação de senha** (`POST /auth/forgot-password`): gera token temporário (1h) e imprime no console da API. Em desenvolvimento, retorna `devResetToken` no body para facilitar o teste.
- **Redefinição de senha** (`POST /auth/reset-password`): valida o token e salva a nova senha com hash.
- **Proteção das rotas** `/settings` e `/tasks`: middleware `authMiddleware` verifica o JWT em cada requisição. Cada usuário acessa apenas seus próprios dados.
- Banco atualizado: modelo `User` com `passwordHash`, `resetToken`, `resetTokenExpiresAt`; `Settings` e `Task` agora têm `userId` (Foreign Key com Cascade Delete).

### Frontend (`chronos-pomodoro`)
- **Tela de Login + Cadastro**: formulário com abas, validação mínima e feedback de erro/sucesso via toast.
- **Fluxo "Esqueci minha senha"**: página `/forgot-password` envia o pedido à API; em ambiente dev, exibe o token e um link direto.
- **Tela "Nova senha"**: página `/reset-password?token=...` confirma o token e salva a nova senha.
- **Proteção de rotas**: `ProtectedRoute` redireciona para `/` se não autenticado; `PublicOnlyRoute` redireciona para `/home` se já autenticado — inclusive ao tentar abrir rotas diretamente pela URL.
- **Boas-vindas**: na tela Home exibe _"Olá, {nome}!"_ com o nome do usuário logado.
- **Logout** no menu (ícone de saída): encerra a sessão e redireciona para o login.
- **JWT persistido em `sessionStorage`**: expira ao fechar a aba/browser.
- Adapters (`settingsAdapter`, `tasksAdapter`) enviam o header `Authorization: Bearer <token>` em todas as chamadas protegidas.

---

## Como subir o projeto

### Pré-requisitos
- Node.js ≥ 18
- MySQL rodando localmente

### 1. Configurar variáveis de ambiente

#### API
```bash
cd projeto-pomodoro/pomodoro-api
cp .env.example .env
# edite .env:
# DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/pomodoro_db"
# JWT_SECRET="coloque-uma-string-longa-e-aleatoria-aqui"
# PORT=3333
```

#### Frontend
```bash
cd projeto-pomodoro/chronos-pomodoro
cp .env.example .env
# .env já vem com: VITE_API_URL=http://localhost:3333
```

### 2. Instalar dependências e rodar migrations

```bash
# API
cd projeto-pomodoro/pomodoro-api
npm install
npx prisma migrate dev --name auth
# (isso cria as tabelas User, Settings e Task com userId)
npm run dev
# API rodando em http://localhost:3333
```

```bash
# Frontend (novo terminal)
cd projeto-pomodoro/chronos-pomodoro
npm install
npm run dev
# App rodando em http://localhost:5173
```

---

## Como testar os fluxos principais

### Cadastro
1. Acesse `http://localhost:5173`
2. Clique na aba **Cadastrar**
3. Preencha nome, e-mail e senha (≥ 6 caracteres) → **Criar conta**
4. Você será redirecionado para a Home com a mensagem "Olá, {nome}!"

### Login
1. Acesse `/` (ou faça logout)
2. Aba **Entrar** → informe e-mail e senha cadastrados
3. Redirecionado para Home

### Uso do app (Pomodoro)
- Configurações e tarefas são salvas por usuário no banco
- Tente abrir `http://localhost:5173/home` sem login → redirecionado para `/`

### Recuperação de senha
1. Clique em **Esqueci minha senha** na tela de login
2. Informe o e-mail cadastrado → **Enviar instruções**
3. O token aparece na tela (ambiente dev) e também no console da API
4. Clique no link exibido ou acesse `/reset-password?token=TOKEN`
5. Defina a nova senha → **Redefinir senha** → redirecionado para login

### Logout
- Clique no ícone de saída (↪) no menu
- Sessão encerrada, redirecionado para `/`
- Tentar acessar `/home` redireciona de volta para login

### Tentativa de acesso sem login
- Abra `http://localhost:5173/history/` ou `/settings/` sem estar logado
- Redirecionado automaticamente para `/`
