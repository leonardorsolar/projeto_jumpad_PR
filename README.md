# API de Usuários - Node.js + Express

Aplicação educacional completa demonstrando uma API RESTful robusta com arquitetura MVC, padrões de error handling profissionais e boas práticas de desenvolvimento Node.js.

## 📋 Sumário

- [Visão Geral](#visão-geral)
- [Início Rápido](#início-rápido)
- [Arquitetura](#arquitetura)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Usando a API](#usando-a-api)
- [Padrões de Error Handling](#padrões-de-error-handling)
- [Desenvolvimento](#desenvolvimento)
- [Deployment](#deployment)
- [Contribuindo](#contribuindo)

---

## 🎯 Visão Geral

Esta é uma **API RESTful para gerenciar usuários** construída com:

- **Express.js** - Framework web rápido e minimalista
- **Node.js** - Runtime JavaScript server-side
- **Arquitetura MVC** - Separação clara de responsabilidades
- **Error Handling Robusto** - Tratamento profissional de erros com logging
- **CORS Habilitado** - Pronto para consumo por clientes web

### Principais Características

✅ API RESTful com endpoints estruturados  
✅ Hierarquia de erros customizada (`ValidationError`, `NotFoundError`, etc.)  
✅ Middleware de tratamento de erros global  
✅ Logging estruturado de requisições e erros  
✅ Validação de entrada com mensagens de erro claras  
✅ Respostas JSON padronizadas  
✅ Arquitetura escalável e mantível  

---

## 🚀 Início Rápido

### Pré-requisitos

- **Node.js** >= 16.x
- **npm** >= 8.x

### Instalação e Execução

```bash
# 1. Clonar repositório (ou extrair arquivos)
cd projeto_iff_aula_QC

# 2. Instalar dependências
npm install

# 3. Iniciar servidor
npm start

# Servidor rodará em: http://localhost:3000
```

**Saída esperada:**
```
✅ Servidor rodando em http://localhost:3000
🌍 Ambiente: development
💡 CORS habilitado
📍 Rotas disponíveis: GET /api/users
```

### Testar a API

```bash
# Health check
curl http://localhost:3000/

# Listar todos os usuários
curl http://localhost:3000/api/users

# Buscar usuário específico
curl http://localhost:3000/api/users/1
```

---

## 🏗️ Arquitetura

### Padrão MVC (Model-View-Controller)

| Camada | Responsabilidade | Arquivos |
|--------|------------------|----------|
| **Model** | Dados e lógica de negócio | `src/data/data.js` |
| **View** | Respostas HTTP/JSON | Controllers retornam dados |
| **Controller** | Requisições HTTP e validação | `src/controllers/userController.js` |
| **Server** | Setup e middlewares | `server.js` |
| **Routes** | Mapeamento de endpoints | `src/routes/userRoutes.js` |

### Fluxo de uma Requisição

```
┌─────────┐
│ Cliente │
└────┬────┘
     │ GET /api/users
     ▼
┌──────────────────────────────────────────┐
│ server.js                                │
│ (Express setup + middlewares)            │
└────┬─────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────┐
│ userRoutes.js                            │
│ (Roteamento)                             │
└────┬─────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────┐
│ userController.js                        │
│ (getAllUsers - Validação + Lógica)       │
└────┬─────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────┐
│ data.js                                  │
│ (Busca dados de usuários)                │
└────┬─────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────┐
│ JSON Response                            │
│ {success: true, data: [...]}             │
└──────────────────────────────────────────┘
```

---

## 📁 Estrutura do Projeto

```
projeto_iff_aula_QC/
│
├── src/                          # Código-fonte da aplicação
│   ├── controllers/
│   │   └── userController.js     # Lógica de requisições de usuários
│   │
│   ├── data/
│   │   └── data.js               # Simulação de banco de dados
│   │
│   ├── routes/
│   │   └── userRoutes.js         # Definição de rotas HTTP
│   │
│   ├── errors/
│   │   └── AppErrors.js          # Hierarquia de erros customizada
│   │
│   └── middleware/
│       └── errorMiddleware.js    # Tratamento global de erros
│
├── public/                       # Arquivos estáticos (opcional)
│
├── server.js                     # Ponto de entrada + configuração Express
├── package.json                  # Dependências e scripts npm
├── .gitignore                    # Arquivos ignorados pelo Git
└── README.md                     # Este arquivo
```

### Descrição dos Arquivos Principais

#### `server.js`
Arquivo principal que:
- Instancia a aplicação Express
- Configura middlewares (CORS, JSON parser, logging)
- Registra rotas
- Inicia o servidor na porta 3000
- Captura erros não tratados

#### `src/controllers/userController.js`
Classe `UserController` com métodos que:
- Recebem requisições HTTP (`req`, `res`, `next`)
- Validam dados de entrada
- Delegam ao modelo de dados
- Retornam respostas estruturadas
- Lançam erros apropriados

#### `src/routes/userRoutes.js`
Define os endpoints:
- `GET /api/users` - Listar todos os usuários
- `GET /api/users/:id` - Buscar usuário por ID

#### `src/data/data.js`
Simula um banco de dados com um array de usuários:
```javascript
[
  { id: 1, name: 'João Silva', email: 'joao@email.com' },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com' },
  { id: 3, name: 'Pedro Oliveira', email: 'pedro@email.com' }
]
```

#### `src/errors/AppErrors.js`
Define classes de erro customizadas:
- `ApplicationError` - Erro base
- `ValidationError` - Dados inválidos
- `NotFoundError` - Recurso não encontrado
- `UnauthorizedError` - Acesso negado
- `ExternalServiceError` - Falha em serviço externo

#### `src/middleware/errorMiddleware.js`
Middleware que:
- Captura todos os erros da aplicação
- Padroniza respostas de erro
- Faz logging estruturado
- Diferencia ambiente dev/prod

---

## ⚙️ Configuração do Ambiente

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (opcional):

```bash
# .env
NODE_ENV=development
PORT=3000
HOST=localhost
```

### Alterações Recomendadas para Produção

```bash
# Produção
NODE_ENV=production
PORT=8080
```

O servidor detecta a variável `NODE_ENV`:
- **development**: Exibe stack traces completos
- **production**: Omite detalhes sensíveis de erro

---

## 📡 Usando a API

### Endpoints Disponíveis

#### 1. Health Check
```http
GET /

Response (200):
{
  "message": "API de Usuários - Online",
  "version": "1.0.0",
  "environment": "development",
  "timestamp": "2026-02-10T10:30:00.000Z"
}
```

#### 2. Listar Todos os Usuários
```http
GET /api/users

Response (200):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com"
    },
    {
      "id": 2,
      "name": "Maria Santos",
      "email": "maria@email.com"
    },
    {
      "id": 3,
      "name": "Pedro Oliveira",
      "email": "pedro@email.com"
    }
  ],
  "count": 3,
  "message": "Usuários listados com sucesso",
  "timestamp": "2026-02-10T10:30:05.123Z"
}
```

#### 3. Buscar Usuário por ID
```http
GET /api/users/:id

Example: GET /api/users/1

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@email.com"
  },
  "message": "Usuário encontrado com sucesso",
  "timestamp": "2026-02-10T10:30:10.456Z"
}

Response (404 - não encontrado):
{
  "success": false,
  "error": {
    "name": "NotFoundError",
    "code": "NOT_FOUND",
    "message": "User não encontrado",
    "statusCode": 404,
    "details": {
      "resource": "User",
      "id": "999"
    },
    "timestamp": "2026-02-10T10:30:15.789Z"
  }
}
```

### Exemplos de Uso com cURL

```bash
# Listar usuários
curl -X GET http://localhost:3000/api/users

# Buscar usuário específico
curl -X GET http://localhost:3000/api/users/1

# Com headers personalizados
curl -X GET http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Accept: application/json"
```

### Exemplos com JavaScript/Fetch

```javascript
// Listar usuários
fetch('http://localhost:3000/api/users')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Buscar usuário por ID
fetch('http://localhost:3000/api/users/1')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

---

## 🛡️ Padrões de Error Handling

### Hierarquia de Erros

A aplicação implementa uma hierarquia profissional de erros:

```
ApplicationError (base)
├── ValidationError (400)
├── NotFoundError (404)
├── UnauthorizedError (401)
├── ConflictError (409)
└── ExternalServiceError (503)
```

### Estrutura de Resposta de Erro

```json
{
  "success": false,
  "error": {
    "name": "ErrorClassName",
    "code": "ERROR_CODE",
    "message": "Mensagem descritiva do erro",
    "statusCode": 400,
    "details": {
      "campo": "informação adicional"
    },
    "timestamp": "2026-02-10T10:30:00.000Z"
  }
}
```

### Exemplos de Erros

**ValidationError (400):**
```json
{
  "success": false,
  "error": {
    "name": "ValidationError",
    "code": "VALIDATION_ERROR",
    "message": "ID do usuário deve ser uma string não vazia",
    "statusCode": 400,
    "details": { "received": "" },
    "timestamp": "2026-02-10T10:30:00.000Z"
  }
}
```

**NotFoundError (404):**
```json
{
  "success": false,
  "error": {
    "name": "NotFoundError",
    "code": "NOT_FOUND",
    "message": "User não encontrado",
    "statusCode": 404,
    "details": { "resource": "User", "id": "999" },
    "timestamp": "2026-02-10T10:30:00.000Z"
  }
}
```

**Erro Interno (500):**
```json
{
  "success": false,
  "error": {
    "name": "ApplicationError",
    "code": "INTERNAL_SERVER_ERROR",
    "message": "Erro interno do servidor",
    "statusCode": 500,
    "details": null,
    "timestamp": "2026-02-10T10:30:00.000Z"
  }
}
```

### Logging de Erros

A aplicação registra todos os erros no console com formato estruturado:

```
==================================================
❌ ERRO [VALIDATION_ERROR]
==================================================
Tipo: ValidationError
Status: 400
Mensagem: ID do usuário deve ser uma string não vazia
Caminho: GET /api/users/
Timestamp: 2026-02-10T10:30:00.000Z
Detalhes: {
  "received": ""
}
==================================================
```

---

## 💻 Desenvolvimento

### Estrutura de Desenvolvimento

#### Adicionar um Novo Endpoint

1. **Criar método no Controller** (`src/controllers/userController.js`):
```javascript
async createUser(req, res, next) {
  try {
    const { name, email } = req.body;
    
    // Validação
    if (!name || !email) {
      throw new ValidationError(
        'Nome e email são obrigatórios',
        { name, email }
      );
    }
    
    // Lógica de negócio
    const newUser = { id: Date.now(), name, email };
    users.push(newUser);
    
    res.status(201).json({
      success: true,
      data: newUser,
      message: 'Usuário criado com sucesso'
    });
  } catch (error) {
    next(error);
  }
}
```

2. **Registrar rota** (`src/routes/userRoutes.js`):
```javascript
router.post('/', (req, res, next) => 
  userController.createUser(req, res, next)
);
```

#### Adicionar Novo Tipo de Erro

1. **Estender `ApplicationError`** em `src/errors/AppErrors.js`:
```javascript
export class RateLimitError extends ApplicationError {
  constructor(message = 'Limite de requisições excedido') {
    super(message, 'RATE_LIMIT_EXCEEDED', 429);
  }
}
```

2. **Usar no Controller**:
```javascript
if (requestCount > MAX_REQUESTS) {
  throw new RateLimitError();
}
```

#### Adicionar Middleware Customizado

1. **Criar middleware** em `src/middleware/`:
```javascript
export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return next(new UnauthorizedError('Token não fornecido'));
  }
  next();
};
```

2. **Registrar no servidor**:
```javascript
app.use('/api', authMiddleware);
```

### Scripts npm

```bash
# Iniciar servidor (produção)
npm start

# Executar testes (não configurado yet)
npm test
```

### Debugging

#### Modo Verbose
```bash
# Adicione ao server.js
console.log('Variáveis disponíveis:', users);
console.log('Rota registrada:', req.method, req.path);
```

#### Usando Node Inspector
```bash
node --inspect server.js
# Abra chrome://inspect em seu navegador
```

---

## 🚀 Deployment

### Deployment em Produção

#### Opção 1: Heroku

```bash
# 1. Criar app
heroku create seu-app-nome

# 2. Configurar variável de ambiente
heroku config:set NODE_ENV=production

# 3. Deploy
git push heroku main
```

**Procfile:**
```
web: node server.js
```

#### Opção 2: Railway.app

```bash
# 1. Conectar repositório
railway link

# 2. Configurar variáveis
railway variables

# 3. Deploy automático
git push
```

#### Opção 3: Render.com

```yaml
# render.yaml
services:
  - type: web
    name: api-usuarios
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
```

#### Opção 4: Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

**Build e Run:**
```bash
docker build -t api-usuarios .
docker run -p 3000:3000 api-usuarios
```

### Checklist de Produção

- [ ] Variáveis de ambiente configuradas
- [ ] NODE_ENV=production
- [ ] Certificados SSL/TLS instalados
- [ ] Backup de dados configurado
- [ ] Monitoring e alertas ativos
- [ ] Logs centralizados (ex: ELK Stack, Datadog)
- [ ] Rate limiting configurado
- [ ] CORS restrito a domínios autorizados
- [ ] Secrets gerenciados com segurança
- [ ] CI/CD pipeline funcional

---

## 📊 Monitoramento em Produção

### Métricas Importantes

1. **Response Time**: Tempo médio de resposta
2. **Error Rate**: Percentual de requisições com erro
3. **Uptime**: Disponibilidade do serviço
4. **Throughput**: Requisições por segundo

### Health Check

```bash
# Adicione ao seu monitor
curl -X GET https://seu-api.com/

# Espera resposta 200
```

---

## 🤝 Contribuindo

### Fluxo de Contribuição

1. **Fork** o repositório
2. **Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```
3. **Commit** suas mudanças
   ```bash
   git commit -m "feat: adicionar nova funcionalidade"
   ```
4. **Push** para a branch
   ```bash
   git push origin feature/nova-funcionalidade
   ```
5. **Abra um Pull Request**

### Padrões de Código

- Use `const` por padrão
- Adicione JSDoc comments para funções
- Siga o padrão de erro handling existente
- Sempre passe `next(error)` em catches

---

## 📚 Recursos Adicionais

### Documentação Oficial

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [REST API Best Practices](https://restfulapi.net/)

### Padrões de Design

- **MVC Pattern**: Separação clara de responsabilidades
- **Error Handling Pattern**: Hierarquia de erros customizada
- **Middleware Pattern**: Pipeline de processamento

### Próximos Passos (Roadmap)

- [ ] Adicionar persistência em banco de dados (PostgreSQL)
- [ ] Implementar autenticação (JWT)
- [ ] Adicionar validação com schema (Joi, Yup)
- [ ] Criar testes automatizados (Jest, Mocha)
- [ ] Dockerizar aplicação
- [ ] Setup CI/CD (GitHub Actions)
- [ ] Adicionar rate limiting
- [ ] Implementar caching (Redis)

---

## 📄 Licença

Este projeto está sob licença ISC. Veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 👤 Autor

Desenvolvido como projeto educacional para demonstrar práticas profissionais de desenvolvimento Node.js.

**Tecnologias Stack:**
- Node.js 18+
- Express.js 5.x
- JavaScript ES6+
- CORS

---

## ❓ FAQ

**P: Como adicionar um banco de dados?**
R: Instale um driver (pg, mysql2) e substitua `src/data/data.js` por queries reais.

**P: Como autenticar requisições?**
R: Implemente middleware de autenticação (JWT) antes de suas rotas.

**P: Como fazer deploy?**
R: Use Heroku, Railway, Render ou Docker com qualquer cloud provider.

**P: Como fazer testes?**
R: Instale Jest e crie arquivos `.test.js` para cada módulo.

**P: O projeto está pronto para produção?**
R: Não. Adicione banco de dados, autenticação, validação e testes antes de produção.

---

**Última atualização:** Fevereiro 10, 2026
