import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { connectDB } from './src/config/db.js';
import { seedInitialData } from './src/utils/seed.js';
import authRoutes from './src/routes/authRoutes.js';
import contentRoutes from './src/routes/contentRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Conectar a la DB y crear datos iniciales si es necesario
connectDB().then(() => {
  seedInitialData();
});

// Middleware
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/content', contentRoutes);

// Ruta Not Found
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT} 👌🏼🆗😃🆗👌🏼`);
});