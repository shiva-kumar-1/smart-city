import { useEffect, useState } from 'react';
import { WeatherAPI } from '../services/api.js';

export default function Weather() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async (q) => {
    setLoading(true); setErr(null);
    try { setData(await WeatherAPI.get(q)); }
    catch (e) { setErr(e.response?.data?.error || e.message); setData(null); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">Live Weather</h1>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (city.trim()) load(city.trim()); }}>
        <input value={city} onChange={(e) => setCity(e.target.value)}
               placeholder="Search city (e.g. Mumbai)"
               className="flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand" />
        <button className="btn btn-primary">Search</button>
      </form>

      {err && <div className="card border-rose-200 bg-rose-50 text-rose-700 text-sm">{err}</div>}
      {loading && <div className="card">Loading…</div>}

      {data && (
        <div className="card flex items-center gap-6">
          {data.icon && <img alt="" src={`https://openweathermap.org/img/wn/${data.icon}@4x.png`} className="h-24 w-24" />}
          <div>
            <div className="text-3xl font-bold text-ink">{Math.round(data.temp)}°C</div>
            <div className="text-slate-600 capitalize">{data.description}</div>
            <div className="text-sm text-slate-500 mt-1">
              {data.city}{data.country ? `, ${data.country}` : ''} · Feels {Math.round(data.feels_like)}°C ·
              Humidity {data.humidity}% · Wind {data.wind} m/s
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
