import { useEffect, useState } from 'react';
import { FiTruck, FiCloud, FiActivity, FiDroplet } from 'react-icons/fi';
import StatCard from '../components/StatCard.jsx';
import { ParkingAPI, WeatherAPI, TrafficAPI, FuelAPI } from '../services/api.js';

export default function Dashboard() {
  const [parking, setParking] = useState(null);
  const [weather, setWeather] = useState(null);
  const [traffic, setTraffic] = useState(null);
  const [fuel, setFuel] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    Promise.allSettled([ParkingAPI.list(), WeatherAPI.get(), TrafficAPI.get(), FuelAPI.list()])
      .then(([p, w, t, f]) => {
        if (p.status === 'fulfilled') setParking(p.value);
        if (w.status === 'fulfilled') setWeather(w.value);
        if (t.status === 'fulfilled') setTraffic(t.value);
        if (f.status === 'fulfilled') setFuel(f.value);
        const fail = [p, w, t, f].find(x => x.status === 'rejected');
        if (fail) setErr('Some data could not be loaded. Check backend & API keys.');
      });
  }, []);

  const totalAvail = parking?.reduce((s, x) => s + x.available_slots, 0) ?? '—';
  const avgCongestion = traffic ? Math.round(traffic.zones.reduce((s, z) => s + z.congestion, 0) / traffic.zones.length) : '—';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">City Dashboard</h1>
        <p className="text-slate-500 text-sm">Live overview of your smart city</p>
      </div>

      {err && <div className="card border-amber-200 bg-amber-50 text-amber-800 text-sm">{err}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FiTruck} label="Parking Available" value={totalAvail} hint={parking ? `${parking.length} lots` : ''} accent="bg-brand" />
        <StatCard icon={FiCloud} label="Weather" value={weather ? `${Math.round(weather.temp)}°C` : '—'} hint={weather?.description} accent="bg-sky-500" />
        <StatCard icon={FiActivity} label="Avg Congestion" value={avgCongestion + (avgCongestion === '—' ? '' : '%')} hint={traffic ? `${traffic.zones.length} zones` : ''} accent="bg-rose-500" />
        <StatCard icon={FiDroplet} label="Fuel Stations" value={fuel?.stations.length ?? '—'} hint="nearby" accent="bg-emerald-500" />
      </div>

      <div className="card">
        <h2 className="font-semibold text-ink mb-2">Welcome 👋</h2>
        <p className="text-slate-600 text-sm">
          Use the navigation to view live parking, weather, traffic and fuel data. Tap the chat bubble
          in the bottom-right to ask SmartCity AI anything about the city.
        </p>
      </div>
    </div>
  );
}
