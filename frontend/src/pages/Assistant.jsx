import { useEffect, useRef, useState } from "react";
import { FaRobot } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { sendChat } from "../services/api";

export default function Assistant() {
  const [msgs, setMsgs] = useState([
    { role: "assistant", content: "Welcome! I can help with parking, traffic, weather, fuel stations and general city info. What would you like to know?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    const history = msgs;
    setMsgs([...msgs, { role: "user", content: text }]);
    setInput("");
    setLoading(true);
    try {
      const { reply } = await sendChat(text, history);
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "assistant", content: "⚠️ " + (e.response?.data?.error || e.message) }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-1">AI Smart City Assistant</h1>
        <p className="text-slate-400">Powered by Google Gemini</p>
      </div>
      <div className="glass rounded-3xl h-[65vh] flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
              {m.role === "assistant" && (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shrink-0"><FaRobot /></div>
              )}
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                m.role === "user"
                  ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-br-sm"
                  : "bg-slate-800 text-slate-200 rounded-bl-sm"
              }`}>{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white"><FaRobot /></div>
              <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-sm">
                <span className="typing-dot"></span><span className="typing-dot"></span><span className="typing-dot"></span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className="p-4 border-t border-white/10 flex gap-2">
          <input
            value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your message..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500" />
          <button onClick={send} disabled={loading}
            className="px-5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:scale-105 transition disabled:opacity-50">
            <FiSend />
          </button>
        </div>
      </div>
    </div>
  );
}
