import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import { properties } from './data.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ ok: true, service: 'stayscape-api', timestamp: new Date().toISOString() });
});

app.get('/api/properties', (_request, response) => {
  response.json({ data: properties });
});

app.get('/api/properties/:id', (request, response) => {
  const property = properties.find((item) => item.id === Number(request.params.id));

  if (!property) {
    response.status(404).json({ message: 'Property not found' });
    return;
  }

  response.json({ data: property });
});

app.post('/api/bookings', (request, response) => {
  const { propertyId, guests, checkIn, checkOut } = request.body as {
    propertyId?: number;
    guests?: number;
    checkIn?: string;
    checkOut?: string;
  };

  if (!propertyId || !guests || !checkIn || !checkOut) {
    response.status(400).json({ message: 'propertyId, guests, checkIn, and checkOut are required' });
    return;
  }

  response.status(201).json({
    data: {
      id: crypto.randomUUID(),
      propertyId,
      guests,
      checkIn,
      checkOut,
      status: 'confirmed',
    },
  });
});

async function start() {
  if (mongoUri) {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } else {
    console.log('MONGODB_URI not set; running with in-memory sample data');
  }

  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
