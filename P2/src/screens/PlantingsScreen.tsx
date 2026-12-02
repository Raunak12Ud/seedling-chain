import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import { SubNav } from "../components/ui/SubNav"
import type { Planting, Screen } from "../types"

export function PlantingsScreen({
  plantings,
  onGo,
  onRecord,
  onRemove,
}: {
  plantings: Planting[]
  onGo: (screen: Screen) => void
  onRecord: () => void
  onRemove: (id: number) => void
}) {
  return (
    <main className="page chain-page">
      <SubNav current="plantings" onGo={onGo} />
      <div className="page-intro">
        <span className="step-count">Yours alone</span>
        <h2>My plantings</h2>
        <p>
          What you’ve planted, kept on this device. Invitations never appear
          here.
        </p>
      </div>
      {plantings.length === 0 ? (
        <div className="empty">
          <Icon name="sprout" size={28} />
          <p>Nothing planted yet. There’s no rush.</p>
          <Button onClick={onRecord}>Record a kindness</Button>
        </div>
      ) : (
        <div className="plant-grid">
          {plantings.map((item) => (
            <article className="plant-card" key={item.id}>
              {item.photo ? (
                <img src={item.photo} alt={item.title} />
              ) : (
                <div className="plant-card-art">
                  <Icon name="sprout" size={30} />
                </div>
              )}
              <div className="plant-card-body">
                <h3>{item.title}</h3>
                {item.note && <p>“{item.note}”</p>}
                <time>
                  {item.date} ·{" "}
                  {item.from === "friend" ? "from a friend’s seed" : "after a kindness"}
                </time>
                <button className="mini-link" onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
