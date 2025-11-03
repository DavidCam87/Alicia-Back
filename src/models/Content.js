import mongoose from 'mongoose';

const EditableItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  text: { type: String },
  src: { type: String },
  alt: { type: String }
}, { _id: false });

const ProjectItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  category: { type: EditableItemSchema },
  title: { type: EditableItemSchema },
  description: { type: EditableItemSchema },
  thumbnailImage: { type: EditableItemSchema },
  galleryImages: [EditableItemSchema]
}, { _id: false });

const contentSchema = new mongoose.Schema({
  page: { type: String, default: 'alicia_lao_portfolio', unique: true },
  hero: {
    title: EditableItemSchema,
    subtitle: EditableItemSchema,
    heroImage: EditableItemSchema
  },
  projects: {
    title: EditableItemSchema,
    description: EditableItemSchema,
    items: [ProjectItemSchema]
  },
  about: {
    title: EditableItemSchema,
    subtitle: EditableItemSchema,
    heading: EditableItemSchema,
    paragraph1: EditableItemSchema,
    paragraph2: EditableItemSchema,
    images: [EditableItemSchema]
  },
  contact: {
    title: EditableItemSchema,
    description: EditableItemSchema,
    email: EditableItemSchema,
    linkedin: EditableItemSchema,
    phone: EditableItemSchema,
  },
  footer: {
    copyright: EditableItemSchema
  }
});

const Content = mongoose.model('Content', contentSchema);
export default Content;