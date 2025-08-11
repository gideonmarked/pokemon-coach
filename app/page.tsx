'use client';
import { useEffect, useState } from "react";
import Autocomplete from "@/components/Autocomplete";

type CollectionItem = { id: string; count: number; card: { id: string; name: string; type?: string | null } };

export default function HomePage() {
  const [collection, setCollection] = useState<CollectionItem[]>([]);
  const [newName, setNewName] = useState("");
  const [count, setCount] = useState(1);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [adding, setAdding] = useState(false);
  const [loadingSuggest, setLoadingSuggest] = useState(false);

  const loadCollection = async () => {
    const res = await fetch("/api/collection");
    const data = await res.json();
    setCollection(data);
  };

  useEffect(() => { loadCollection(); }, []);

  const addToCollection = async (cardName: string, qty: number) => {
    setAdding(true);
    await fetch("/api/collection", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardName, count: qty })
    });
    setAdding(false);
    setNewName("");
    setCount(1);
    loadCollection();
  };

  const runSuggest = async () => {
    setLoadingSuggest(true);
    const res = await fetch("/api/suggest", { method: "POST" });
    const data = await res.json();
    setSuggestions(data.suggestions || []);
    setLoadingSuggest(false);
  };

  return (
    <main className="space-y-6">
      <section className="card space-y-4">
        <h2 className="h2">Add Cards to Global DB</h2>
        <p className="text-sm text-slate-600">
          The app only knows cards that users upload. Type to see suggestions from existing names. Click to pick.
        </p>
        <Autocomplete onPick={(name) => setNewName(name)} />
        <div className="flex gap-2 items-center">
          <input className="input" placeholder="Card name" value={newName} onChange={e => setNewName(e.target.value)} />
          <input className="input w-24" type="number" min={1} max={60} value={count} onChange={e => setCount(parseInt(e.target.value || '1', 10))} />
          <button className="btn btn-primary" disabled={!newName || adding}
            onClick={() => addToCollection(newName, count)}>
            {adding ? "Adding…" : "Add to My Collection"}
          </button>
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="h2">My Collection</h2>
        <table className="table">
          <thead><tr>
            <th>#</th><th>Card</th><th>Type</th><th>Qty</th>
          </tr></thead>
          <tbody>
            {collection.map((item, i) => (
              <tr key={item.id}>
                <td>{i+1}</td>
                <td>{item.card.name}</td>
                <td>{item.card.type || "-"}</td>
                <td>{item.count}</td>
              </tr>
            ))}
            {!collection.length && (
              <tr><td colSpan={4} className="text-center py-6 text-slate-500">No cards yet.</td></tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="card space-y-3">
        <h2 className="h2">Suggest Decks</h2>
        <p className="text-sm text-slate-600">
          Suggestions are based on archetype templates and your owned cards. Needs ≥70% of core cards.
        </p>
        <button className="btn btn-primary" onClick={runSuggest} disabled={loadingSuggest}>
          {loadingSuggest ? "Thinking…" : "Get Suggestions"}
        </button>
        <div className="grid md:grid-cols-2 gap-4 pt-2">
          {suggestions.map((s:any) => (
            <div key={s.archetype} className="border rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{s.archetype}</div>
                <span className="badge">Score {s.score}</span>
              </div>
              <div className="text-sm">
                <div><span className="font-medium">Owned core:</span> {s.ownedCore.join(", ") || "—"}</div>
                <div><span className="font-medium">Missing core:</span> {s.missingCore.join(", ") || "—"}</div>
                <div><span className="font-medium">Flex picks:</span> {s.suggestedFlex.map((f:any)=>`${f.name}×${f.count}`).join(", ") || "—"}</div>
                <div className="text-xs text-slate-500 mt-1">Format: {s.format}</div>
              </div>
            </div>
          ))}
          {!suggestions.length && !loadingSuggest && (
            <div className="text-slate-500">No suggestions yet. Add more core cards.</div>
          )}
        </div>
      </section>
    </main>
  );
}
