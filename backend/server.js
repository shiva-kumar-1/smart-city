require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const supabase =
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
    : null;

// ---------- PARKING ----------
app.get("/api/parking", async (_req, res) => {
  if (!supabase) return res.status(500).json({ error: "Supabase not configured" });
  const { data, error } = await supabase
    .from("parking_slots")
    .select("*")
    .order("id", { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/parking/reserve/:id", async (req, res) => {
  if (!supabase) return res.status(500).json({ error: "Supabase not configured" });
  const id = Number(req.params.id);
  const { data: row, error: e1 } = await supabase
    .from("parking_slots").select("*").eq("id", id).single();
  if (e1) return res.status(404).json({ error: e1.message });
  if (row.available_slots <= 0) return res.status(400).json({ error: "No slots available" });
  const { data, error } = await supabase
    .from("parking_slots")
    .update({ available_slots: row.available_slots - 1 })
    .eq("id", id).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/parking/release/:id", async (req, res) => {
  if (!supabase) return res.status(500).json({ error: "Supabase not configured" });
  const id = Number(req.params.id);
  const { data: row, error: e1 } = await supabase
    .from("parking_slots").select("*").eq("id", id).single();
  if (e1) return res.status(404).json({ error: e1.message });
  if (row.available_slots >= row.total_slots)
    return res.status(400).json({ error: "Already at full capacity" });
  const { data, error } = await supabase
    .from("parking_slots")
    .update({ available_slots: row.available_slots + 1 })
    .eq("id", id).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// ---------- WEATHER ----------
app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city || process.env.WEATHER_CITY || "Bengaluru";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    const { data } = await axios.get(url);
    res.json({
      city: data.name,
      temp: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    });
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.message || err.message });
  }
});

// ---------- TRAFFIC (mock) ----------
const TRAFFIC_DATA = [
  { road: "MG Road", level: "High", note: "Peak hour congestion." },
  { road: "Bus Stand Junction", level: "Medium", note: "Moderate flow." },
  { road: "Railway Station", level: "Low", note: "Smooth movement." },
  { road: "Market Circle", level: "High", note: "Heavy traffic. Use Ring Road." },
];
app.get("/api/traffic", (_req, res) => {
  res.json({
    roads: TRAFFIC_DATA,
    recommendation:
      "Heavy traffic near Market Circle and MG Road. Prefer Ring Road and Railway Station route.",
  });
});

// ---------- FUEL STATIONS (mock) ----------
const FUEL_STATIONS = [
  { name: "Indian Oil — City Center", distance: "1.2 km", address: "MG Road, City Center" },
  { name: "HP Petrol Pump", distance: "2.5 km", address: "Ring Road" },
  { name: "Bharat Petroleum", distance: "3.8 km", address: "Bus Stand Road" },
  { name: "Shell Fuel Station", distance: "4.6 km", address: "Highway Bypass" },
  { name: "Reliance Petrol", distance: "5.2 km", address: "Industrial Area" },
  { name: "Essar Pump", distance: "6.0 km", address: "Outer Ring Road" },
];
app.get("/api/fuelstations", (_req, res) => res.json(FUEL_STATIONS));

// ---------- CHAT (Gemini) ----------
const SYSTEM_PROMPT =
  "You are SmartCity AI Assistant. Help users regarding: Parking availability, Traffic suggestions, Weather, Fuel stations, General Smart City guidance. Always answer politely and briefly.";

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};
    if (!message) return res.status(400).json({ error: "message required" });
    if (!process.env.GEMINI_API_KEY)
      return res.status(500).json({ error: "GEMINI_API_KEY not configured" });

    const contents = [
      ...history.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const { data } = await axios.post(url, {
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
    });
    const reply =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ||
      "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.error?.message || err.message });
  }
});

app.get("/", (_req, res) => res.json({ status: "SmartCity API running" }));

app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
