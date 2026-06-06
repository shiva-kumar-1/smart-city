import { Router } from 'express';
const router = Router();

const STATIONS = [
  { id: 1, name: 'Indian Oil — MG Road', brand: 'IndianOil', distance_km: 1.2, petrol: 104.5, diesel: 92.3, open: true },
  { id: 2, name: 'HP Petrol Pump — Indiranagar', brand: 'HPCL', distance_km: 2.4, petrol: 104.8, diesel: 92.6, open: true },
  { id: 3, name: 'Bharat Petroleum — Koramangala', brand: 'BPCL', distance_km: 3.1, petrol: 104.6, diesel: 92.4, open: true },
  { id: 4, name: 'Shell — Outer Ring Road', brand: 'Shell', distance_km: 5.6, petrol: 110.2, diesel: 96.1, open: true },
  { id: 5, name: 'Reliance — Whitefield', brand: 'Reliance', distance_km: 8.0, petrol: 105.1, diesel: 93.0, open: false }
];

router.get('/', (_req, res) => res.json({ stations: STATIONS }));

export default router;
