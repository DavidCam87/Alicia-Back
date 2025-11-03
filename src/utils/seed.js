import User from '../models/User.js';
import Content from '../models/Content.js';
import { initialContent } from './initialContent.js';

export const seedInitialData = async () => {
  try {
    // 1. Crear usuario administrador si no existe
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (!adminExists) {
      const adminUser = new User({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin'
      });
      await adminUser.save();
      console.log('Usuario administrador creado con éxito.');
    }

    // 2. Crear documento de contenido si no existe
    const contentExists = await Content.findOne({ page: 'alicia_lao_portfolio' }); // ID actualizado
    if (!contentExists) {
      await Content.create(initialContent);
      console.log('Contenido inicial del portafolio guardado en la base de datos.');
    }
  } catch (error) {
    console.error('Error durante la inicialización de datos (seed):', error);
  }
};