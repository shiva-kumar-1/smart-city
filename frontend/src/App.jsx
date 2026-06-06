import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Parking from './pages/Parking.jsx';
import Weather from './pages/Weather.jsx';
import Traffic from './pages/Traffic.jsx';
import Fuel from './pages/Fuel.jsx';
import ChatWidget from './components/ChatWidget.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/parking" element={<Parking />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/fuel" element={<Fuel />} />
          <Route path="*" element={<div className="card">Page not found</div>} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-slate-500 py-4">
        SmartCity AI Assistant · Hackathon Edition
      </footer>
      <ChatWidget />
    </div>
  );
}
