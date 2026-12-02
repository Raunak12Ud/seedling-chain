import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"

export function ReceiveScreen({
  chainCount,
  onAccept,
  onLater,
  onDecline,
}: {
  chainCount?: number
  onAccept: () => void
  onLater: () => void
  onDecline: () => void
}) {
  return (
    <main className="page receive-page">
      <div className="invite-seal">
        <Icon name="sprout" size={30} />
      </div>
      <span className="soft-label">A private invitation</span>
      <h2>Kindness reached you</h2>
      <p className="lead">
        Someone did something kind, planted something, and thought of you.
        You’re invited to continue the chain in your own way.
      </p>
      {chainCount !== undefined && chainCount > 0 && (
        <p className="lead">
          {chainCount === 1
            ? "You’d be the second planting in this chain."
            : `${chainCount} plantings have grown in this chain so far. Yours would be next.`}
        </p>
      )}
      <blockquote>“Thought you might like this—no pressure at all.”</blockquote>
      <div className="receive-actions">
        <Button onClick={onAccept}>
          <Icon name="sprout" size={18} /> Plant something
        </Button>
        <Button variant="secondary" onClick={onLater}>
          Not right now
        </Button>
        <button className="decline-link" onClick={onDecline}>
          Decline quietly
        </button>
      </div>
      <p className="privacy-note centered">
        <Icon name="lock" size={14} /> They won’t be notified if you decline.
      </p>
    </main>
  )
}
