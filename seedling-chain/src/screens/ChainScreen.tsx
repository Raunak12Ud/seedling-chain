import { ChainEntry } from "../components/ChainEntry"
import { Icon } from "../components/ui/Icon"
import { SubNav } from "../components/ui/SubNav"
import type { ChainItem, Screen } from "../types"

export function ChainScreen({
  trunk,
  roots,
  count,
  onGo,
}: {
  trunk: ChainItem
  roots: ChainItem[]
  count?: number
  onGo: (screen: Screen) => void
}) {
  return (
    <main className="page chain-page">
      <SubNav current="chain" onGo={onGo} />
      <div className="page-intro">
        <span className="step-count">A living record</span>
        <h2>The Seedling Chain</h2>
        <p>
          Only things people chose to plant appear here. Everything else stays
          private.
          {count !== undefined && ` This chain has ${count} ${count === 1 ? "planting" : "plantings"} so far.`}
        </p>
      </div>
      <div className="root-tree">
        <ChainEntry item={trunk} trunk />
        <div className="roots" aria-label="Roots of the chain">
          {roots.map((item) => (
            <ChainEntry key={item.key} item={item} />
          ))}
        </div>
      </div>
      <p className="chain-end">
        <span />
        <Icon name="sprout" size={17} />
        <span />
        The chain grows only when someone chooses to plant.
        <span />
        <Icon name="sprout" size={17} />
        <span />
      </p>
    </main>
  )
}
