import { Router } from 'express';
import { UserController } from '../controllers/userController.js';

const router = Router();
const userController = new UserController();

// Rotas de usuários
router.get('/', (req, res) => userController.getAllUsers(req, res));


export default router;
