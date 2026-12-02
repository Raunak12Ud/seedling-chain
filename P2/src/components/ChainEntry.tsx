import type { ChainItem } from "../types"
import { PlantArt } from "./art/PlantArt"

export function ChainEntry({ item, trunk }: { item: ChainItem; trunk?: boolean }) {
  return (
    <article
      className={`rt-entry ${trunk ? "rt-trunk" : ""} ${item.grown ? "rt-new" : ""}`}
    >
      <div className="rt-text">
        <span className={`rt-tag ${item.example ? "rt-tag-ex" : ""}`}>
          {item.tag}
        </span>
        <h3>{item.title}</h3>
        {item.note && <p>“{item.note}”</p>}
        <time>{item.time}</time>
      </div>
      {item.photo ? (
        <img className="rt-img" src={item.photo} alt={item.title} />
      ) : (
        <PlantArt kind={item.art} />
      )}
    </article>
  )
}
