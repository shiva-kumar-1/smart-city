import { Router } from 'express';
import axios from 'axios';

const router = Router();

const SYSTEM_PROMPT = `You are SmartCity AI, a friendly assistant for a smart city app.
You help residents with: parking availability, traffic conditions, weather,
fuel station info, public transport tips, and general city navigation.
Keep answers concise (3-6 sentences). If asked about live data, remind the user
they can check the Parking, Traffic, and Weather pages for real-time info.`;

router.post('/', async (req, res, next) => {
  try {
    const { message, history = [] } = req.body || {};
    if (!message || typeof message !== 'string')
      return res.status(400).json({ error: 'message (string) is required' });

    const key = process.env.GEMINI_API_KEY;
    if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY missing' });

    const contents = [
      ...history.slice(-10).map(h => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      })),
      { role: 'user', parts: [{ text: message }] }
    ];

    const { data } = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`,
      {
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
      },
      { headers: { 'Content-Type': 'application/json' } }
    );

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
      || "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (e) {
    if (e.response) return res.status(e.response.status).json({ error: e.response.data?.error?.message || 'Gemini API error' });
    next(e);
  }
});

export default router;
