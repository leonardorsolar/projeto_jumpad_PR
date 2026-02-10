/**
 * AppErrors.js - Hierarquia customizada de erros da aplicação
 * Implementa padrão de error handling robusto com códigos de erro e detalhes
 */

/**
 * Classe base para todos os erros da aplicação
 * Fornece estrutura consistente com código, status HTTP e detalhes
 */
export class ApplicationError extends Error {
  constructor(
    message,
    code = 'INTERNAL_SERVER_ERROR',
    statusCode = 500,
    details = null
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    this.timestamp = new Date().toISOString();

    // Capturar stack trace
    Error.captureStackTrace(this, this.constructor);
  }

  /**
   * Converte o erro para formato JSON para resposta HTTP
   */
  toJSON() {
    return {
      success: false,
      error: {
        name: this.name,
        code: this.code,
        message: this.message,
        statusCode: this.statusCode,
        details: this.details,
        timestamp: this.timestamp
      }
    };
  }
}

/**
 * Erro de validação - quando dados de entrada são inválidos
 */
export class ValidationError extends ApplicationError {
  constructor(message, details = null) {
    super(
      message || 'Dados inválidos',
      'VALIDATION_ERROR',
      400,
      details
    );
  }
}

/**
 * Erro de recurso não encontrado
 */
export class NotFoundError extends ApplicationError {
  constructor(resource, id = null) {
    const details = id ? { resource, id } : { resource };
    super(
      `${resource} não encontrado`,
      'NOT_FOUND',
      404,
      details
    );
  }
}

/**
 * Erro de acesso não autorizado
 */
export class UnauthorizedError extends ApplicationError {
  constructor(message = 'Acesso não autorizado') {
    super(message, 'UNAUTHORIZED', 401);
  }
}

/**
 * Erro de recurso duplicado
 */
export class ConflictError extends ApplicationError {
  constructor(message, details = null) {
    super(message, 'CONFLICT', 409, details);
  }
}

/**
 * Erro externo - quando um serviço externo falha
 */
export class ExternalServiceError extends ApplicationError {
  constructor(service, message, details = null) {
    super(
      `Erro do serviço externo: ${service} - ${message}`,
      'EXTERNAL_SERVICE_ERROR',
      503,
      { service, ...details }
    );
  }
}
