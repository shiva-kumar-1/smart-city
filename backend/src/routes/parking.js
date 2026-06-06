import { Router } from 'express';
import { supabase } from '../services/supabase.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('parking_slots')
      .select('*')
      .order('id');
    if (error) throw error;
    res.json(data);
  } catch (e) { next(e); }
});

router.post('/reserve/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { data: slot, error: e1 } = await supabase
      .from('parking_slots').select('*').eq('id', id).single();
    if (e1) throw e1;
    if (!slot) return res.status(404).json({ error: 'Slot not found' });
    if (slot.available_slots <= 0) return res.status(409).json({ error: 'Lot is full' });

    const { data, error } = await supabase
      .from('parking_slots')
      .update({ available_slots: slot.available_slots - 1 })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    res.json({ ok: true, slot: data });
  } catch (e) { next(e); }
});

router.post('/release/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { data: slot, error: e1 } = await supabase
      .from('parking_slots').select('*').eq('id', id).single();
    if (e1) throw e1;
    if (!slot) return res.status(404).json({ error: 'Slot not found' });
    if (slot.available_slots >= slot.total_slots)
      return res.status(409).json({ error: 'Already at full capacity' });

    const { data, error } = await supabase
      .from('parking_slots')
      .update({ available_slots: slot.available_slots + 1 })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    res.json({ ok: true, slot: data });
  } catch (e) { next(e); }
});

export default router;
