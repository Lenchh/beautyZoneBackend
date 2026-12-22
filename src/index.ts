import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.rotes.js';
import bookingRoutes from './routes/booking.routes.js';
import userRoutes from './routes/user.routes.js';
import salonRoutes from './routes/salon.routes.js';

const app = express();

app.use(
  cors({
    origin: ['http://localhost:5173', 'https://lenchh.github.io'],
    credentials: true,
  })
);

app.use(express.json());

app.use('/api/auth', authRoutes);

app.use('/api/bookings', bookingRoutes);

app.use('/api/users', userRoutes);
app.use('/api', salonRoutes);

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
