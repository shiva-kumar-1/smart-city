# SmartCity AI Assistant

A full-stack hackathon-ready Smart City web application with:
- **Smart Parking** — real-time slot availability, reserve/release (Supabase-backed)
- **Live Weather** — current conditions via OpenWeather
- **Traffic Snapshot** — mock congestion data per zone
- **Fuel Stations** — nearby stations with prices
- **AI City Assistant** — chatbot powered by Google Gemini

## Tech Stack
- **Backend:** Node.js, Express, Supabase JS, Axios, dotenv, CORS
- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Axios, React Icons
- **DB:** Supabase (PostgreSQL)
- **AI:** Google Gemini (`gemini-1.5-flash`)

---

## 1. Prerequisites
- Node.js 18+
- A Supabase project (free tier is fine)
- API keys: OpenWeather, Google Gemini (Google AI Studio)

## 2. Database Setup (Supabase)
Run this SQL in the Supabase SQL editor:

```sql
create table parking_slots (
  id serial primary key,
  name text not null,
  location text not null,
  total_slots integer not null,
  available_slots integer not null,
  status text default 'open'
);

insert into parking_slots (name, location, total_slots, available_slots) values
  ('City Center Lot A', 'Downtown', 50, 12),
  ('Mall Garage B', 'Westside', 120, 47),
  ('Station Parking', 'Central Station', 80, 5),
  ('Airport P3', 'Airport', 200, 156),
  ('Riverside Lot', 'Riverside', 40, 0);
```

## 3. Backend Setup
```bash
cd backend
cp .env.example .env   # then edit .env with your keys
npm install
npm run dev
```
Backend runs on http://localhost:5000

### Required env vars (backend/.env)
```
PORT=5000
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJ...           # service_role key
OPENWEATHER_API_KEY=...
GEMINI_API_KEY=...
DEFAULT_CITY=Bengaluru
```

## 4. Frontend Setup
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend runs on http://localhost:5173

### Required env vars (frontend/.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 5. API Endpoints
| Method | Path | Description |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/parking | List parking slots |
| POST | /api/parking/reserve/:id | Reserve a slot |
| POST | /api/parking/release/:id | Release a slot |
| GET | /api/weather?city=NAME | Current weather |
| GET | /api/traffic | Traffic snapshot |
| GET | /api/fuelstations | Nearby fuel stations |
| POST | /api/chat | AI assistant `{ message, history? }` |

## 6. Deployment
- **Backend:** Render / Railway / Fly.io. Set env vars in dashboard.
- **Frontend:** Vercel / Netlify. Set `VITE_API_BASE_URL` to deployed backend URL.

## License
MIT
