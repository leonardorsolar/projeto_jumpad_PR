import { users } from '../data/data.js';
import { ApplicationError, NotFoundError, ValidationError } from '../errors/AppErrors.js';

/**
 * UserController - Responsável por lidar com requisições e respostas HTTP
 * Segue o padrão MVC: recebe requisições, valida dados e delega à lógica de negócio
 * Implementa padrões robustos de tratamento de erro
 */
export class UserController {
  /**
   * getAllUsers: Retorna todos os usuários
   * Fluxo: Requisição GET → Controller → Data.js → Resposta JSON
   * Lança: ApplicationError em caso de falha
   */
  async getAllUsers(req, res, next) {
    try {
      if (!users || !Array.isArray(users)) {
        throw new ApplicationError(
          'Base de dados de usuários indisponível',
          'DATABASE_ERROR',
          500
        );
      }

      res.status(200).json({
        success: true,
        data: users,
        count: users.length,
        message: 'Usuários listados com sucesso',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * getUserById: Retorna um usuário específico
   * Valida: ID fornecido
   * Lança: ValidationError se ID inválido, NotFoundError se usuário não existe
   */
  async getUserById(req, res, next) {
    try {
      const { id } = req.params;

      // Validação do ID
      if (!id || typeof id !== 'string' || id.trim() === '') {
        throw new ValidationError(
          'ID do usuário deve ser uma string não vazia',
          { received: id }
        );
      }

      const user = users.find(u => u.id === id);
      if (!user) {
        throw new NotFoundError('User', id);
      }

      res.status(200).json({
        success: true,
        data: user,
        message: 'Usuário encontrado com sucesso',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  }

}
