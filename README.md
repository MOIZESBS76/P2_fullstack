# Sistema de Cadastro de Produtos e Geração de Etiquetas Inteligentes

## 📋 Descrição

Sistema fullstack para cadastro de produtos com geração de etiquetas inteligentes contendo informações como lote, data de preparo, data de validade e condições de armazenamento. Desenvolvido como projeto acadêmico da disciplina de Desenvolvimento Fullstack.

## 🚀 Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 18+ | Biblioteca frontend |
| Tailwind CSS | 3+ | Framework de estilização |
| Vite | 5+ | Bundler |
| PocketBase | latest | Backend (API REST + SQLite + autenticação JWT) |
| Docker | latest | Containerização |
| Docker Compose | latest | Orquestração |
| Nginx | latest alpine | Servidor web e proxy reverso |


## 📁 Estrutura do Projeto

P2_Etiqueta/
├── backend/
│   ├── pb_data/          # Banco de dados SQLite (persistente)
│   ├── pb_migrations/    # Migrações automáticas do PocketBase
│   └── pb_hooks/         # Hooks personalizados
├── src/                  # Código fonte React
│   ├── components/       # Componentes reutilizáveis
│   ├── pages/            # Páginas da aplicação
│   └── services/         # Serviços de API e autenticação
├── public/               # Arquivos públicos/estáticos
├── Dockerfile            # Dockerfile do frontend React
├── nginx.conf            # Configuração do Nginx com proxy reverso
├── docker-compose.yml    # Orquestração dos containers
├── package.json          # Dependências do frontend
└── README.md

## ⚙️ Pré-requisitos

- Docker Desktop instalado
- Git (opcional)
- Navegador moderno

## 🔧 Como Executar o Projeto

### 1. Clone o repositório
```bash
git clone https://github.com/MOIZESBS76/P2_Etiqueta.git
cd P2_Etiqueta

2. Suba os containersdocker compose up --build

3. Crie o superusuário administrador (em outro terminal)
docker exec -it moizes_pocketbase /usr/local/bin/pocketbase superuser upsert admin@admin.com 123456789 --dir=/pb_data

4. Acesse o sistema

Endpoint - http://localhost
Descrição - Frontend - Login e cadastro de produtos / 
Credenciais - Usuário comum (criar no signup)

Endpoint - http://localhost:8090/_/
Descrição - Painel Admin PocketBase
Credenciais - admin@admin.com / 123456789

5. Configure a coleção de produtos
Acesse http://localhost:8090/_/ e login com admin@admin.com / 123456789
Crie coleção "produtos" (Base collection)
Campos:

nome (Plain text, Required)
lote (Plain text)
data_preparo (Plain text)
data_validade (Plain text)
condicao (Plain text)
ativo (Bool)
responsavel (Relation → users)
Aba API Rules: deixar todos os 5 campos vazios (cadeados abertos)
Salvar

6. Cadastre um usuário comumAcesse http://localhost/signup, crie conta com e-mail e senha (mínimo 8 caracteres).7. Use o sistemaFaça login, cadastre produtos e gere etiquetas.

🌐 Portas e Comunicação

Container - moizes_frontend
Porta - 80
Acesso - http://localhost
Função - Interface React (Nginx)

Container - moizes_pocketbase
Porta - 8090
Acesso - http://localhost:8090
Função - API e painel admin
- O Nginx do frontend faz proxy reverso de /api/ para o PocketBase, eliminando CORS.

🐳 Comandos Úteis
- docker compose up --build    # Iniciar projeto
- docker compose down          # Parar containers
- docker compose logs -f       # Ver logs
- docker compose down -v       # Parar e apagar dados do banco

🧪 Fluxo de Teste
- Subir containers
- Criar superusuário admin
- Criar coleção produtos no painel
- Cadastrar usuário comum em /signup
- Fazer login e cadastrar produto
- Verificar etiqueta gerada
- Confirmar produto salvo no painel admin

📝 Funcionalidades
Frontend:
- Tela de login com JWT
- Cadastro de usuários
- Navegação entre páginas
- CRUD de produtos
- Geração de etiquetas
- Mensagens de sucesso/erro
- Interface responsiva
- Rotas protegidas
Backend:
- API REST PocketBase
- Autenticação JWT
- Coleções users e produtos
- Regras de permissão por API
- Migrações automáticas
- Dados persistentes via Docker volume
Infraestrutura:
- Dockerfile multi-stage
- Docker Compose com frontend + backend
- Proxy reverso Nginx
- Rede interna entre containers
- Volumes persistentes

📄 Licença

- Projeto acadêmico.

- Desenvolvido por Moizes para a disciplina de Desenvolvimento Fullstack.