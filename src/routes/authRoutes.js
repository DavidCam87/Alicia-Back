import { Router } from 'express';
import { login } from '../controllers/authController.js';
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Ventana de tiempo: 15 minutos
  max: 5, // Límite: 5 intentos de login por IP dentro de la ventana de tiempo
  message: { message: 'Demasiados intentos de inicio de sesión desde esta IP, por favor intente de nuevo después de 15 minutos' },
  standardHeaders: true, // Devuelve información del límite en las cabeceras `RateLimit-*`
  legacyHeaders: false, // Deshabilita las cabeceras `X-RateLimit-*`
});
const router = Router();

router.post('/login', loginLimiter, login);

export default router;