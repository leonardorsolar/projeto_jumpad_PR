import { ApplicationError } from '../errors/AppErrors.js';

/**
 * Middleware de tratamento de erros global
 * Captura todos os erros e retorna respostas estruturadas
 * IMPORTANTE: Deve ser registrado APÓS todas as rotas
 */
export const errorHandler = (err, req, res, next) => {
  const NODE_ENV = process.env.NODE_ENV || 'development';

  // Se não for um ApplicationError, converter
  let error = err;
  if (!(err instanceof ApplicationError)) {
    error = new ApplicationError(
      err.message || 'Erro interno do servidor',
      'INTERNAL_SERVER_ERROR',
      500,
      NODE_ENV === 'development' ? { originalError: err.message } : null
    );
  }

  // Log do erro
  const logMessage = `\n${'='.repeat(50)}\n❌ ERRO [${error.code}]\n${'='.repeat(50)}\nTipo: ${error.name}\nStatus: ${error.statusCode}\nMensagem: ${error.message}\nCaminho: ${req.method} ${req.path}\nTimestamp: ${error.timestamp}\n${error.details ? `Detalhes: ${JSON.stringify(error.details, null, 2)}\n` : ''}${NODE_ENV === 'development' && err.stack ? `Stack:\n${err.stack}\n` : ''}${'='.repeat(50)}\n`;

  console.error(logMessage);

  // Resposta ao cliente
  const response = error.toJSON();

  res.status(error.statusCode).json(response);
};

/**
 * Middleware para rotas não encontradas
 * Retorna erro 404 estruturado
 */
export const notFoundHandler = (req, res, next) => {
  const error = new ApplicationError(
    `Rota não encontrada: ${req.method} ${req.path}`,
    'ROUTE_NOT_FOUND',
    404,
    { method: req.method, path: req.path }
  );

  next(error);
};
