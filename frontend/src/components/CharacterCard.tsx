import type { Character } from "../types";
export default function CharacterCard({character, onSelect}: {
  character: Character; onSelect: (c: Character) => void
}) {
  return <button className="character-card" onClick={() => onSelect(character)}>
    <div className="avatar">{character.name.slice(0, 1).toUpperCase()}</div>
    <div><h3>{character.name}</h3><p>{character.description || character.personality}</p></div>
    <span className="open">Open chat →</span>
  </button>;
}
