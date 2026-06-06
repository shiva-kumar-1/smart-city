export default function Loader({ rows = 3 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="glass rounded-2xl p-6 animate-pulse">
          <div className="h-4 bg-slate-700 rounded w-2/3 mb-3"></div>
          <div className="h-3 bg-slate-700 rounded w-1/2 mb-6"></div>
          <div className="h-10 bg-slate-700 rounded"></div>
        </div>
      ))}
    </div>
  );
}
