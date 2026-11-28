import type { Character, Message } from "../types";
const API = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async function listCharacters(): Promise<Character[]> {
  const r = await fetch(`${API}/characters/`);
  if (!r.ok) throw new Error("Could not load characters");
  return r.json();
}
export async function createCharacter(payload: Omit<Character, "id">): Promise<Character> {
  const r = await fetch(`${API}/characters/`, {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error("Could not create character");
  return r.json();
}
export async function sendMessage(characterId: number, message: string, history: Message[]) {
  const r = await fetch(`${API}/chat/`, {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({character_id: characterId, message, history})
  });
  if (!r.ok) throw new Error("Chat request failed");
  return r.json() as Promise<{character: string; response: string}>;
}
