import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log('Base de datos conectada con éxito.');
  } catch (error) {
    console.error('Error al conectar la base de datos:', error);
    process.exit(1);
  }
};