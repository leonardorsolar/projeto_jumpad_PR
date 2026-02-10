import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import userRoutes from './src/routes/userRoutes.js';
import { errorHandler, notFoundHandler } from './src/middleware/errorMiddleware.js';

// Configuração de variáveis de ambiente
const HOST = 'localhost';
const PORT = 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Instanciar o app Express
const app = express();

// Obter o diretório atual (necessário para ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Middlewares de parsing e CORS
app.use(cors()); // Habilitar CORS
app.use(express.json()); // Parsear JSON
app.use(express.urlencoded({ extended: true })); // Parsear form data
app.use(express.static('public')); // Servir arquivos estáticos da pasta public

// Middleware de logging (simples)
app.use((req, res, next) => {
  console.log(`📋 ${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rota de teste (health check)
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Usuários - Online',
    version: '1.0.0',
    environment: NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// Registrar rotas da API
app.use('/api/users', userRoutes);

// Tratamento de rota não encontrada (deve vir ANTES do errorHandler)
app.use(notFoundHandler);

// Middleware de tratamento de erros (DEVE ser o ÚLTIMO)
app.use(errorHandler);

// Iniciar o servidor
app.listen(PORT, HOST, () => {
  console.log(`✅ Servidor rodando em http://${HOST}:${PORT}`);
  console.log(`🌍 Ambiente: ${NODE_ENV}`);
  console.log(`💡 CORS habilitado`);
  console.log(`📍 Rotas disponíveis: GET /api/users`);
});

// Tratamento de erros não capturados
process.on('unhandledRejection', (reason, promise) => {
  console.error('⚠️  Promise rejeitada não tratada:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('🔴 Exceção não capturada:', error);
  process.exit(1);
});
