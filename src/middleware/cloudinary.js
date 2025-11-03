import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'Alicia_Lao',
    allowed_formats: ['jpg', 'png', 'jpeg', 'gif', 'webp'],
    transformation: [{ width: 1920, height: 1080, crop: 'limit' }] // redimensiona imágenes grandes
  }
});

export const upload = multer({
  storage,
  // límite de tamaño de archivo (ej: 10 MB)
  limits: { fileSize: 10 * 1024 * 1024 },
});
export { cloudinary };