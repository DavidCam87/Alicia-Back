import { Router } from 'express';
import {
  getContent, updateText, updateImage, addProject, removeItemFromSection, addImageToAbout, addImageToProjectGallery, removeImageFromProjectGallery
} from '../controllers/contentController.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/cloudinary.js';

const router = Router();

router.get('/', getContent);

// Rutas para editar un campo individual
router.put('/item/text/:id', authenticate, isAdmin, updateText);
router.post('/item/image/:id', authenticate, isAdmin, upload.single('image'), updateImage);

// --- RUTAS DE COLECCIÓN ---
router.post('/collection/projects', authenticate, isAdmin, addProject);
router.post('/collection/about', authenticate, isAdmin, upload.single('image'), addImageToAbout);

// Ruta genérica para eliminar (Proyectos enteros o Imágenes de About)
router.delete('/collection/:section/:itemId', authenticate, isAdmin, removeItemFromSection);

// --- RUTAS PARA LA GALERÍA DE UN PROYECTO ---
router.post('/collection/projects/:projectId/gallery', authenticate, isAdmin, upload.single('image'), addImageToProjectGallery);
router.delete('/collection/projects/:projectId/gallery/:imageId', authenticate, isAdmin, removeImageFromProjectGallery);

export default router;