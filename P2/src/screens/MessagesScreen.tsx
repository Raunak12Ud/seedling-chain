import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import type { InboxSeed } from "../types"

export function MessagesScreen({
  inbox,
  onAccept,
  onLater,
  onDecline,
}: {
  inbox: InboxSeed[]
  onAccept: (id: number) => void
  onLater: () => void
  onDecline: (id: number) => void
}) {
  return (
    <main className="page chain-page">
      <div className="page-intro">
        <span className="step-count">Private</span>
        <h2>Messages</h2>
        <p>
          Seeds your friends send will appear here. There’s no deadline, and
          nothing to keep up with.
        </p>
      </div>
      {inbox.length === 0 ? (
        <div className="empty">
          <Icon name="mail" size={28} />
          <p>No messages yet. When a friend sends you a seed, you’ll find it here.</p>
        </div>
      ) : (
        <div className="message-list">
          {inbox.map((item) => (
            <article className="message-card" key={item.id}>
              <div className="message-head">
                <span className="message-icon">
                  <Icon name="sprout" size={20} />
                </span>
                <div>
                  <strong>Your friend sent you a seed</strong>
                  <small>{item.date}</small>
                </div>
              </div>
              {item.total !== undefined && item.total > 0 && (
                <small>
                  {item.total} {item.total === 1 ? "planting" : "plantings"} in this chain so far
                </small>
              )}
              <p className="message-body">“Thought you might like this—no pressure at all.”</p>
              <div className="message-actions">
                <Button onClick={() => onAccept(item.id)}>
                  <Icon name="sprout" size={18} /> Plant something
                </Button>
                <Button variant="secondary" onClick={onLater}>
                  Not right now
                </Button>
                <button className="decline-link" onClick={() => onDecline(item.id)}>
                  Decline quietly
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
