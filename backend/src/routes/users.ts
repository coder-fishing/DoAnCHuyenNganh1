import express from 'express';
import { syncUser, getUser } from '../controllers/userController.js';
import { verifyJWTOptional } from '../middleware/auth.js';

const router = express.Router();

router.post('/sync', syncUser);
router.get('/', verifyJWTOptional, getUser);

export default router;
