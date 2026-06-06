import { useEffect, useState } from 'react';
import { ParkingAPI } from '../services/api.js';

function occupancyColor(avail, total) {
  const ratio = avail / total;
  if (ratio === 0) return 'bg-rose-500';
  if (ratio < 0.2) return 'bg-amber-500';
  return 'bg-emerald-500';
}

export default function Parking() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);
  const [err, setErr] = useState(null);

  const load = async () => {
    setLoading(true); setErr(null);
    try { setSlots(await ParkingAPI.list()); }
    catch (e) { setErr(e.response?.data?.error || e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const act = async (id, kind) => {
    setBusy(id + kind); setErr(null);
    try {
      const r = kind === 'reserve' ? await ParkingAPI.reserve(id) : await ParkingAPI.release(id);
      setSlots(s => s.map(x => x.id === id ? r.slot : x));
    } catch (e) { setErr(e.response?.data?.error || e.message); }
    finally { setBusy(null); }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Smart Parking</h1>
          <p className="text-slate-500 text-sm">Reserve or release a slot in real time</p>
        </div>
        <button className="btn btn-ghost" onClick={load}>Refresh</button>
      </div>

      {err && <div className="card border-rose-200 bg-rose-50 text-rose-700 text-sm">{err}</div>}
      {loading && <div className="card">Loading…</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slots.map(s => {
          const ratio = s.total_slots ? s.available_slots / s.total_slots : 0;
          return (
            <div key={s.id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-ink">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.location}</div>
                </div>
                <span className={`text-white text-xs px-2 py-1 rounded-full ${occupancyColor(s.available_slots, s.total_slots)}`}>
                  {s.available_slots}/{s.total_slots}
                </span>
              </div>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${occupancyColor(s.available_slots, s.total_slots)}`} style={{ width: `${ratio * 100}%` }} />
              </div>
              <div className="mt-4 flex gap-2">
                <button className="btn btn-primary flex-1" disabled={busy || s.available_slots === 0}
                        onClick={() => act(s.id, 'reserve')}>
                  {busy === s.id + 'reserve' ? 'Reserving…' : 'Reserve'}
                </button>
                <button className="btn btn-ghost flex-1" disabled={busy || s.available_slots >= s.total_slots}
                        onClick={() => act(s.id, 'release')}>
                  {busy === s.id + 'release' ? 'Releasing…' : 'Release'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
