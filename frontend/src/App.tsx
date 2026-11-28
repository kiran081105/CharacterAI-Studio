import { useEffect, useState } from "react";
import type { Character } from "./types";
import { listCharacters } from "./services/api";
import Dashboard from "./pages/Dashboard";
import CharacterStudio from "./pages/CharacterStudio";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selected, setSelected] = useState<Character | null>(null);
  const [tab, setTab] = useState<"dashboard"|"studio">("dashboard");
  const [error, setError] = useState("");
  async function refresh() {
    try { setCharacters(await listCharacters()); setError(""); }
    catch { setError("Cannot connect to backend. Start FastAPI on port 8000."); }
  }
  useEffect(() => { void refresh(); }, []);
  function created(c: Character) { setCharacters(old => [c, ...old]); setSelected(c); setTab("dashboard"); }
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark">✦</span> CharacterAI <em>Studio</em></div>
      <p className="nav-label">WORKSPACE</p>
      <button className={tab==="dashboard"?"nav active":"nav"} onClick={()=>{setTab("dashboard");setSelected(null)}}>▦ &nbsp; Dashboard</button>
      <button className={tab==="studio"?"nav active":"nav"} onClick={()=>{setTab("studio");setSelected(null)}}>＋ &nbsp; Character Studio</button>
      <div className="sidebar-note"><strong>Creator workspace</strong><p>Design personalities. Test conversations. Build experiences.</p></div>
    </aside>
    <section className="main">
      <header className="topbar"><span>AI CHARACTER PLATFORM</span><span className="status">● API workspace</span></header>
      {error && <p className="error">{error}</p>}
      {selected ? <><button className="back" onClick={()=>setSelected(null)}>← Back to characters</button><ChatWindow character={selected}/></> :
        tab==="studio" ? <CharacterStudio onCreated={created}/> : <Dashboard characters={characters} onSelect={setSelected}/>}
      <footer>CharacterAI Studio · Prototype · AI-generated responses may be inaccurate.</footer>
    </section>
  </main>;
}
