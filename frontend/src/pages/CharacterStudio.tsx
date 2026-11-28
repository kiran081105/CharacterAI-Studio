import { useState } from "react";
import { createCharacter } from "../services/api";
import type { Character } from "../types";

export default function CharacterStudio({onCreated}: {onCreated: (c: Character) => void}) {
  const [form, setForm] = useState({name:"", description:"", personality:"Friendly, curious and helpful", system_prompt:"You are a helpful AI character. Answer naturally and stay in character."});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function update(key: keyof typeof form, value: string) { setForm(old => ({...old, [key]: value})); }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try { const c = await createCharacter({...form, avatar_url: null}); onCreated(c); }
    catch (err) { setError(err instanceof Error ? err.message : "Creation failed"); }
    finally { setBusy(false); }
  }
  return <form className="studio-form" onSubmit={submit}>
    <h2>Create an AI character</h2>
    <label>Character name<input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="e.g. Nova" /></label>
    <label>Description<input value={form.description} onChange={e=>update("description",e.target.value)} placeholder="A short introduction" /></label>
    <label>Personality<textarea required value={form.personality} onChange={e=>update("personality",e.target.value)} /></label>
    <label>System instructions<textarea required value={form.system_prompt} onChange={e=>update("system_prompt",e.target.value)} /></label>
    {error && <p className="error">{error}</p>}
    <button disabled={busy}>{busy ? "Creating…" : "Create character"}</button>
  </form>;
}
