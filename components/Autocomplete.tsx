'use client';
import { useEffect, useMemo, useState } from "react";

export default function Autocomplete({ onPick }: { onPick: (name: string) => void }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    const run = async () => {
      const url = q ? `/api/cards?q=${encodeURIComponent(q)}` : "/api/cards";
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) return;
      const data = await res.json();
      setItems(data);
    };
    run();
    return () => ctrl.abort();
  }, [q]);

  return (
    <div className="space-y-2">
      <input className="input" placeholder="Type card name…"
        value={q} onChange={e => setQ(e.target.value)} />
      {!!items.length && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {items.map((c:any) => (
            <button key={c.id} className="btn" onClick={() => onPick(c.name)}>
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
