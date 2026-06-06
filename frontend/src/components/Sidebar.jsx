import { NavLink } from "react-router-dom";
import {
  FiHome, FiMap, FiCloud, FiInfo, FiX, FiAlertCircle,
} from "react-icons/fi";
import { FaParking, FaGasPump, FaRobot, FaCity } from "react-icons/fa";

const links = [
  { to: "/", label: "Dashboard", icon: <FiHome /> },
  { to: "/parking", label: "Parking", icon: <FaParking /> },
  { to: "/traffic", label: "Traffic", icon: <FiMap /> },
  { to: "/weather", label: "Weather", icon: <FiCloud /> },
  { to: "/fuel", label: "Fuel Stations", icon: <FaGasPump /> },
  { to: "/assistant", label: "AI Assistant", icon: <FaRobot /> },
  { to: "/emergency", label: "Emergency", icon: <FiAlertCircle /> },
  { to: "/about", label: "About", icon: <FiInfo /> },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 h-full w-64 glass z-50 transform transition-transform
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaCity className="text-3xl text-blue-400" />
            <div>
              <h1 className="font-bold text-lg bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">SmartCity</h1>
              <p className="text-xs text-slate-400">AI Assistant</p>
            </div>
          </div>
          <button className="lg:hidden text-xl" onClick={onClose}><FiX /></button>
        </div>
        <nav className="px-3 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to} to={l.to} end={l.to === "/"} onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border border-blue-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`
              }>
              <span className="text-lg">{l.icon}</span>
              <span className="font-medium">{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 text-xs text-slate-500 text-center">
          © {new Date().getFullYear()} SmartCity AI
        </div>
      </aside>
    </>
  );
}
