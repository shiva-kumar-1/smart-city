import { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';
import { ChatAPI } from '../services/api.js';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm SmartCity AI. Ask me about parking, traffic, weather or anything city-related." }
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, sending]);

  const send = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    setInput('');
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next); setSending(true);
    try {
      const { reply } = await ChatAPI.send(text, next);
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages([...next, { role: 'assistant', content: '⚠️ ' + (err.response?.data?.error || err.message) }]);
    } finally { setSending(false); }
  };

  return (
    <>
      <button onClick={() => setOpen(o => !o)}
              className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-brand text-white shadow-lg grid place-items-center hover:bg-brand-dark transition">
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-40 w-[92vw] max-w-sm h-[70vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-brand to-brand-dark text-white px-4 py-3">
            <div className="font-semibold">SmartCity AI</div>
            <div className="text-xs opacity-80">Powered by Gemini</div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                m.role === 'user' ? 'ml-auto bg-brand text-white rounded-br-sm'
                                  : 'mr-auto bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
              }`}>{m.content}</div>
            ))}
            {sending && (
              <div className="mr-auto bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3 py-2 text-sm flex gap-1">
                <span className="typing-dot">●</span>
                <span className="typing-dot" style={{ animationDelay: '.15s' }}>●</span>
                <span className="typing-dot" style={{ animationDelay: '.3s' }}>●</span>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="p-2 border-t border-slate-200 flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything…"
                   className="flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand text-sm" />
            <button className="btn btn-primary" disabled={sending || !input.trim()}><FiSend /></button>
          </form>
        </div>
      )}
    </>
  );
}
