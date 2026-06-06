import { Router } from 'express';
import axios from 'axios';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const city = req.query.city || process.env.DEFAULT_CITY || 'Bengaluru';
    const key = process.env.OPENWEATHER_API_KEY;
    if (!key) return res.status(500).json({ error: 'OPENWEATHER_API_KEY missing' });

    const { data } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: { q: city, units: 'metric', appid: key }
    });

    res.json({
      city: data.name,
      country: data.sys?.country,
      temp: data.main?.temp,
      feels_like: data.main?.feels_like,
      humidity: data.main?.humidity,
      wind: data.wind?.speed,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon
    });
  } catch (e) {
    if (e.response) return res.status(e.response.status).json({ error: e.response.data?.message || 'Weather API error' });
    next(e);
  }
});

export default router;
