import { NavLink } from 'react-router-dom';
import { FiHome, FiTruck, FiCloud, FiActivity, FiDroplet } from 'react-icons/fi';

const links = [
  { to: '/', label: 'Dashboard', icon: FiHome },
  { to: '/parking', label: 'Parking', icon: FiTruck },
  { to: '/weather', label: 'Weather', icon: FiCloud },
  { to: '/traffic', label: 'Traffic', icon: FiActivity },
  { to: '/fuel', label: 'Fuel', icon: FiDroplet }
];

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand to-brand-dark grid place-items-center text-white font-bold">S</div>
          <span className="font-bold text-ink">SmartCity AI</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  isActive ? 'bg-brand text-white' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon /> <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
