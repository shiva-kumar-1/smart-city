export default function StatCard({ icon: Icon, label, value, hint, accent = 'bg-brand' }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`${accent} text-white h-12 w-12 rounded-xl grid place-items-center text-xl`}>
        <Icon />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
        <div className="text-2xl font-bold text-ink">{value}</div>
        {hint && <div className="text-xs text-slate-500 mt-0.5">{hint}</div>}
      </div>
    </div>
  );
}
