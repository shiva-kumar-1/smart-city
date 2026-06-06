import { useEffect, useState } from 'react';
import { TrafficAPI } from '../services/api.js';

const levelColor = { heavy: 'bg-rose-500', moderate: 'bg-amber-500', light: 'bg-emerald-500' };

export default function Traffic() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  const load = async () => {
    try { setData(await TrafficAPI.get()); setErr(null); }
    catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t); }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">Traffic Snapshot</h1>
        <button className="btn btn-ghost" onClick={load}>Refresh</button>
      </div>
      {err && <div className="card border-rose-200 bg-rose-50 text-rose-700 text-sm">{err}</div>}
      <div className="text-xs text-slate-500">Updated: {data?.updated_at && new Date(data.updated_at).toLocaleTimeString()}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.zones.map(z => (
          <div key={z.zone} className="card">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-ink">{z.zone}</div>
              <span className={`text-white text-xs px-2 py-1 rounded-full capitalize ${levelColor[z.level]}`}>{z.level}</span>
            </div>
            <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full ${levelColor[z.level]}`} style={{ width: `${z.congestion}%` }} />
            </div>
            <div className="mt-2 text-sm text-slate-600">Congestion {z.congestion}% · Avg speed {z.avg_speed_kmh} km/h</div>
          </div>
        ))}
      </div>
    </div>
  );
}
