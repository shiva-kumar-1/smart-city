import { useEffect, useState } from "react";
import { FaGasPump, FaMapMarkerAlt } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { getFuelStations } from "../services/api";
import Loader from "../components/Loader";

export default function FuelStations() {
  const [list, setList] = useState(null);
  useEffect(() => { getFuelStations().then(setList).catch(() => {}); }, []);

  if (!list) return <Loader />;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-1">Fuel Stations</h1>
        <p className="text-slate-400">Find fuel stations near you</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <div key={i} className="glass rounded-2xl p-6 card-hover animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white text-xl">
                <FaGasPump />
              </div>
              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full border border-yellow-500/40">{s.distance}</span>
            </div>
            <h3 className="text-lg font-bold">{s.name}</h3>
            <p className="text-sm text-slate-400 flex items-center gap-1 mt-1"><FaMapMarkerAlt /> {s.address}</p>
            <a href={`https://www.google.com/maps/search/${encodeURIComponent(s.name + " " + s.address)}`}
              target="_blank" rel="noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:scale-[1.02] transition">
              Open in Maps <FiExternalLink />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
