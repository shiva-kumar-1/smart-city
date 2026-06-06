import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import parkingRoutes from './routes/parking.js';
import weatherRoutes from './routes/weather.js';
import trafficRoutes from './routes/traffic.js';
import fuelRoutes from './routes/fuel.js';
import chatRoutes from './routes/chat.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', service: 'smartcity-backend', time: new Date().toISOString() })
);

app.use('/api/parking', parkingRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/traffic', trafficRoutes);
app.use('/api/fuelstations', fuelRoutes);
app.use('/api/chat', chatRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartCity backend listening on :${PORT}`));
