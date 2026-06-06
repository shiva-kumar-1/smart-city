import { Router } from 'express';
const router = Router();

const ZONES = ['Downtown', 'Westside', 'Central Station', 'Airport Rd', 'Tech Park', 'Riverside'];

router.get('/', (_req, res) => {
  const now = Date.now();
  const data = ZONES.map((zone, i) => {
    const seed = Math.sin(now / 60000 + i) * 0.5 + 0.5;
    const congestion = Math.round(seed * 100);
    return {
      zone,
      congestion,
      level: congestion > 75 ? 'heavy' : congestion > 45 ? 'moderate' : 'light',
      avg_speed_kmh: Math.max(8, Math.round(60 - congestion * 0.5))
    };
  });
  res.json({ updated_at: new Date().toISOString(), zones: data });
});

export default router;
