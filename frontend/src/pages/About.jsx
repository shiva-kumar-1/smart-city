import { FaCity } from "react-icons/fa";

export default function About() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-8 animate-slide-up bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
        <div className="flex items-center gap-4 mb-4">
          <FaCity className="text-5xl text-blue-400" />
          <div>
            <h1 className="text-3xl font-bold">SmartCity AI Assistant</h1>
            <p className="text-slate-400">An AI-powered Smart City platform.</p>
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed">
          SmartCity AI Assistant is a unified platform that brings urban services together —
          parking, traffic, weather, fuel stations, emergency services, and an AI-powered chatbot.
          Built for hackathons, citizens, and city planners, the platform demonstrates how AI and
          modern web technology can make cities more efficient, safer, and friendlier.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Card title="Current Features" items={[
          "🅿️ Smart Parking with live availability",
          "🚦 Traffic Management & AI suggestions",
          "🌤️ Real-time Weather (OpenWeather)",
          "⛽ Fuel Station Finder",
          "🤖 AI Citizen Assistant (Gemini)",
          "🚨 Emergency services quick access",
        ]} />
        <Card title="Future Scope" items={[
          "🛣️ Road Damage Detection",
          "😴 Driver Drowsiness Detection",
          "🎯 AI Speed Monitoring",
          "📡 IoT Sensor Integration",
          "🚦 Smart Traffic Lights",
          "🌱 Pollution & Air Quality Tracking",
        ]} />
      </div>
    </div>
  );
}

function Card({ title, items }) {
  return (
    <div className="glass rounded-2xl p-6 animate-slide-up">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <ul className="space-y-2 text-slate-300">
        {items.map((i, k) => <li key={k}>{i}</li>)}
      </ul>
    </div>
  );
}
