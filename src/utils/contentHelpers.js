import { cloudinary } from '../middleware/cloudinary.js';

/**
 * Busca recursivamente la ruta de un elemento por su ID dentro del documento de contenido.
 * @param {object} doc - El documento de Mongoose.
 * @param {string} targetId - El ID a buscar.
 * @returns {string|null} La ruta al elemento o null si no se encuentra.
 */
export const findPathById = (doc, targetId) => {
  const search = (obj, target, currentPath = '') => {
    if (!obj || typeof obj !== 'object') return null;
    if (obj.id === target) return currentPath;

    for (const key of Object.keys(obj)) {
      const newPath = currentPath ? `${currentPath}.${key}` : key;
      const result = search(obj[key], target, newPath);
      if (result) return result;
    }
    return null;
  };
  return search(doc.toObject(), targetId);
};

/**
 * Extrae el public_id de una URL de Cloudinary.
 * @param {string} url - La URL de la imagen.
 * @returns {string|null}
 */
const extractPublicId = (url) => {
  if (!url) return null;
  const regex = /upload\/(?:v\d+\/)?(.+?)(?:\.\w+)?$/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

/**
 * Borra una imagen de Cloudinary usando su URL completa.
 * @param {string} imageUrl - La URL de la imagen a borrar.
 */
export const deleteCloudinaryImage = async (imageUrl) => {
  const publicId = extractPublicId(imageUrl);
  if (publicId) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      console.error("Error al borrar la imagen de Cloudinary:", error);
    }
  }
};