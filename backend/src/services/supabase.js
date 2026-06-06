import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_KEY;

if (!url || !key) {
  console.warn('[supabase] SUPABASE_URL / SUPABASE_SERVICE_KEY missing — parking endpoints will fail until configured.');
}

export const supabase = createClient(url || 'http://localhost', key || 'placeholder', {
  auth: { persistSession: false }
});
