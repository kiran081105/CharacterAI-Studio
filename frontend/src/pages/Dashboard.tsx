import type { Character } from "../types";
import CharacterCard from "../components/CharacterCard";
export default function Dashboard({characters, onSelect}: {
  characters: Character[]; onSelect: (c: Character) => void
}) {
  return <section><div className="section-title"><div><p className="eyebrow">YOUR WORKSPACE</p><h2>Characters</h2></div><span>{characters.length} created</span></div>
    {characters.length === 0 ? <p className="empty">No characters yet. Create your first character in Character Studio.</p> :
      <div className="character-grid">{characters.map(c=><CharacterCard key={c.id} character={c} onSelect={onSelect}/>)}</div>}
  </section>;
}
