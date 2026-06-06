import { FaHospital, FaAmbulance, FaFireExtinguisher } from "react-icons/fa";
import { GiPoliceBadge } from "react-icons/gi";

const services = [
  { name: "Hospital", icon: <FaHospital />, query: "hospital near me", gradient: "from-emerald-500 to-teal-500" },
  { name: "Police Station", icon: <GiPoliceBadge />, query: "police station near me", gradient: "from-blue-500 to-indigo-500" },
  { name: "Fire Station", icon: <FaFireExtinguisher />, query: "fire station near me", gradient: "from-red-500 to-orange-500" },
  { name: "Ambulance", icon: <FaAmbulance />, query: "ambulance service near me", gradient: "from-pink-500 to-rose-500" },
];

export default function Emergency() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-1">Emergency Services</h1>
        <p className="text-slate-400">Quick access to critical services around you</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <a key={i} href={`https://www.google.com/maps/search/${encodeURIComponent(s.query)}`}
            target="_blank" rel="noreferrer"
            className="glass rounded-2xl p-8 card-hover animate-slide-up flex items-center gap-5 group">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white text-4xl shadow-xl group-hover:scale-110 transition`}>
              {s.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold">{s.name}</h3>
              <p className="text-slate-400">Tap to find nearest on Maps</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
