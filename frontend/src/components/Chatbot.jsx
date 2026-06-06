import { useEffect, useRef, useState } from "react";
import { FaRobot } from "react-icons/fa";
import { FiX, FiSend } from "react-icons/fi";
import { sendChat } from "../services/api";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "assistant", content: "Hi! I'm your SmartCity Assistant. Ask me about parking, traffic, weather, or fuel stations." },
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-2xl shadow-2xl hover:scale-110 transition-all z-40 flex items-center justify-center animate-float">
        <FaRobot />
      </button>

      {open && (
        <div className="fixed bottom-6 right-6 w-[90vw] max-w-md h-[70vh] glass rounded-3xl flex flex-col z-50 shadow-2xl animate-slide-up overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-blue-500/20 to-cyan-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white"><FaRobot /></div>
              <div>
                <div className="font-bold text-white">SmartCity AI</div>
                <div className="text-xs text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400"></span> Online
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-xl hover:text-red-400"><FiX /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                  m.role === "user"
                    ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-br-sm"
                    : "bg-slate-800 text-slate-200 rounded-bl-sm"
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-sm">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="p-3 border-t border-white/10 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask anything..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-white"
            />
            <button onClick={send} disabled={loading}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white hover:scale-105 transition disabled:opacity-50">
              <FiSend />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
