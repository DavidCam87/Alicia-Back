import Content from '../models/Content.js';
import { v4 as uuidv4 } from 'uuid';
import { findPathById, deleteCloudinaryImage } from '../utils/contentHelpers.js';

// ¡LA LÍNEA CLAVE! Usamos el ID de página de nuestro nuevo proyecto
const PAGE_ID = 'alicia_lao_portfolio';

export const getContent = async (req, res) => {
  try {
    const content = await Content.findOne({ page: PAGE_ID });
    if (!content) return res.status(404).json({ message: 'Contenido no encontrado.' });
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el contenido', error: error.message });
  }
};

export const updateText = async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  try {
    const content = await Content.findOne({ page: PAGE_ID });
    if (!content) return res.status(404).json({ message: "Documento no encontrado." });

    const fieldPath = findPathById(content, id);
    if (!fieldPath) {
      return res.status(404).json({ message: `Elemento con ID '${id}' no encontrado.` });
    }

    await Content.updateOne(
      { page: PAGE_ID },
      { $set: { [`${fieldPath}.text`]: text } }
    );
    res.status(200).json({ message: 'Texto actualizado con éxito.' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el texto', error: error.message });
  }
};

export const updateImage = async (req, res) => {
  const { id } = req.params;
  if (!req.file) return res.status(400).json({ message: 'No se ha subido ningún archivo.' });

  const newSrc = req.file.path;

  try {
    const content = await Content.findOne({ page: PAGE_ID });
    if (!content) return res.status(404).json({ message: "Documento no encontrado." });

    const fieldPath = findPathById(content, id);
    if (!fieldPath) {
      return res.status(404).json({ message: `Elemento con ID '${id}' no encontrado.` });
    }

    const getNestedValue = (obj, path) => path.split('.').reduce((acc, part) => acc && acc[part], obj);
    const oldImageObject = getNestedValue(content.toObject(), fieldPath);
    const oldImageSrc = oldImageObject?.src;

    if (oldImageSrc) {
      await deleteCloudinaryImage(oldImageSrc);
    }

    await Content.updateOne(
      { page: PAGE_ID },
      { $set: { [`${fieldPath}.src`]: newSrc } }
    );

    res.status(200).json({ message: 'Imagen actualizada con éxito.', src: newSrc });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la imagen', error: error.message });
  }
};

export const addProject = async (req, res) => {
  const newProjectTemplate = {
    id: uuidv4(),
    category: { id: uuidv4(), text: "Nueva Categoría" },
    title: { id: uuidv4(), text: "Nuevo Proyecto" },
    description: { id: uuidv4(), text: "Descripción del nuevo proyecto." },
    thumbnailImage: { id: uuidv4(), src: "https://www.pngkey.com/png/full/354-3547345_diseo-grfico-imagenes-de-diseo-grafico-digital.png", alt: "Imagen por defecto" },
    galleryImages: []
  };

  try {
    await Content.updateOne(
      { page: PAGE_ID },
      { $push: { 'projects.items': newProjectTemplate } }
    );
    return res.status(201).json({ message: 'Proyecto añadido con éxito.' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al añadir el proyecto', error: error.message });
  }
};

export const addImageToAbout = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No se ha subido ningún archivo.' });
  }
  const newAboutImage = { id: uuidv4(), src: req.file.path, alt: "Imagen sobre nosotros" };
  try {
    await Content.updateOne(
      { page: PAGE_ID },
      { $push: { 'about.images': newAboutImage } }
    );
    res.status(201).json({ message: 'Imagen añadida con éxito.', newItem: newAboutImage });
  } catch (error) {
    res.status(500).json({ message: 'Error al añadir la imagen', error: error.message });
  }
};

export const removeItemFromSection = async (req, res) => {
  const { section, itemId } = req.params;

  try {
    const content = await Content.findOne({ page: PAGE_ID });
    if (!content) {
      return res.status(404).json({ message: "Contenido no encontrado." });
    }

    let itemToRemove;
    let fieldPath;
    let imageUrl;

    switch (section) {
      case 'projects':
        fieldPath = 'projects.items';
        itemToRemove = content.projects.items.find(p => p.id === itemId);
        imageUrl = itemToRemove?.thumbnailImage?.src;
        if (itemToRemove && itemToRemove.galleryImages && itemToRemove.galleryImages.length > 0) {
          for (const img of itemToRemove.galleryImages) {
            await deleteCloudinaryImage(img.src);
          }
        }
        break;
      case 'about':
        fieldPath = 'about.images';
        itemToRemove = content.about.images.find(i => i.id === itemId);
        imageUrl = itemToRemove?.src;
        break;
      default:
        return res.status(400).json({ message: "Sección no válida." });
    }

    if (!itemToRemove) {
      return res.status(404).json({ message: `Elemento con ID '${itemId}' no encontrado.` });
    }

    await deleteCloudinaryImage(imageUrl);
    const pullQuery = { id: itemId };
    const result = await Content.updateOne({ page: PAGE_ID }, { $pull: { [fieldPath]: pullQuery } });

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: `Elemento con ID '${itemId}' no encontrado en la DB.` });
    }

    res.status(200).json({ message: 'Elemento eliminado con éxito de la web y de Cloudinary.' });

  } catch (error) {
    console.error("Error al eliminar item:", error);
    res.status(500).json({ message: 'Error en el servidor al eliminar el elemento', error: error.message });
  }
};

export const addImageToProjectGallery = async (req, res) => {
  const { projectId } = req.params;
  if (!req.file) {
    return res.status(400).json({ message: 'No se ha subido ningún archivo.' });
  }

  const newGalleryImage = { id: uuidv4(), src: req.file.path, alt: "Imagen de galería" };

  try {
    await Content.updateOne(
      { page: PAGE_ID, 'projects.items.id': projectId },
      { $push: { 'projects.items.$.galleryImages': newGalleryImage } }
    );
    res.status(201).json({ message: 'Imagen añadida a la galería.', newItem: newGalleryImage });
  } catch (error) {
    res.status(500).json({ message: 'Error al añadir la imagen a la galería', error: error.message });
  }
};

export const removeImageFromProjectGallery = async (req, res) => {
  const { projectId, imageId } = req.params;

  try {
    const content = await Content.findOne({ page: PAGE_ID });
    if (!content) {
      return res.status(404).json({ message: "Contenido no encontrado." });
    }

    // Encontrar la imagen específica para borrarla de Cloudinary
    const project = content.projects.items.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({ message: "Proyecto no encontrado." });
    }

    const imageToRemove = project.galleryImages.find(img => img.id === imageId);
    if (imageToRemove) {
      await deleteCloudinaryImage(imageToRemove.src);
    } else {
      return res.status(404).json({ message: "Imagen de galería no encontrada." });
    }

    // Sacar la imagen del array 'galleryImages' de ese proyecto
    await Content.updateOne(
      { page: PAGE_ID, 'projects.items.id': projectId },
      { $pull: { 'projects.items.$.galleryImages': { id: imageId } } }
    );

    res.status(200).json({ message: 'Imagen eliminada de la galería.' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la imagen de la galería', error: error.message });
  }
};