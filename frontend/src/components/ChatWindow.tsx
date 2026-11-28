import { useState } from "react";
import type { Character, Message } from "../types";
import { sendMessage } from "../services/api";

export default function ChatWindow({character}: {character: Character}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, {role: "user" as const, content: text}];
    setMessages(next); setInput(""); setBusy(true); setError("");
    try {
      const result = await sendMessage(character.id, text, messages);
      setMessages([...next, {role: "assistant", content: result.response}]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally { setBusy(false); }
  }

  return <section className="chat">
    <header><div className="avatar small">{character.name[0].toUpperCase()}</div>
      <div><strong>{character.name}</strong><small>AI character · Text chat</small></div>
    </header>
    <div className="messages">
      {messages.length === 0 && <p className="empty">Start a conversation with {character.name}.</p>}
      {messages.map((m, i) => <div key={i} className={`bubble ${m.role}`}>
        <small>{m.role === "user" ? "You" : character.name}</small><p>{m.content}</p>
      </div>)}
      {busy && <p className="muted">Generating response…</p>}
      {error && <p className="error">{error}</p>}
    </div>
    <form onSubmit={submit} className="composer">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Message your character…" />
      <button disabled={busy || !input.trim()}>Send</button>
    </form>
  </section>;
}
