import { useEffect, useState } from 'react';
import { FuelAPI } from '../services/api.js';

export default function Fuel() {
  const [stations, setStations] = useState([]);
  const [err, setErr] = useState(null);
  useEffect(() => {
    FuelAPI.list().then(d => setStations(d.stations)).catch(e => setErr(e.message));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">Nearby Fuel Stations</h1>
      {err && <div className="card border-rose-200 bg-rose-50 text-rose-700 text-sm">{err}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stations.map(s => (
          <div key={s.id} className="card">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-ink">{s.name}</div>
                <div className="text-xs text-slate-500">{s.brand} · {s.distance_km} km away</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${s.open ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                {s.open ? 'Open' : 'Closed'}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-xs text-slate-500">Petrol</div><div className="font-semibold text-ink">₹{s.petrol.toFixed(2)}</div></div>
              <div className="rounded-lg bg-slate-50 p-3"><div className="text-xs text-slate-500">Diesel</div><div className="font-semibold text-ink">₹{s.diesel.toFixed(2)}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
