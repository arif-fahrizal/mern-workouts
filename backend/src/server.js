import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { connectDB } from './config/db.js';
import userRoutes from './routes/user.route.js';
import workoutsRoutes from './routes/workouts.route.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/workouts', workoutsRoutes);

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('App is running in PORT: ', process.env.PORT);
    });
  })
  .catch(error => {
    console.log('Error connecting to DB');
    console.error(error);
  });
