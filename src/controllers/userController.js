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

  /**
   * createUser: Cria um novo usuário
   * Valida: name e email são obrigatórios
   * Lança: ValidationError se dados inválidos
   */
  async createUser(req, res, next) {
    try {
      const { name, email } = req.body;

      // Validação dos dados
      if (!name || typeof name !== 'string' || name.trim() === '') {
        throw new ValidationError(
          'Nome é obrigatório e deve ser uma string não vazia',
          { received: name }
        );
      }

      if (!email || typeof email !== 'string' || email.trim() === '') {
        throw new ValidationError(
          'Email é obrigatório e deve ser uma string não vazia',
          { received: email }
        );
      }

      // Validação de email com regex simples
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new ValidationError(
          'Email inválido',
          { received: email }
        );
      }

      // Verifica se email já existe
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        throw new ValidationError(
          'Email já cadastrado',
          { received: email }
        );
      }

      // Cria novo usuário
      const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: name.trim(),
        email: email.trim()
      };

      users.push(newUser);

      res.status(201).json({
        success: true,
        data: newUser,
        message: 'Usuário criado com sucesso',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  }

}
