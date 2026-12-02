import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import type { EmailStatus } from "../types"

export function InviteScreen({
  invites,
  count,
  onChange,
  onClear,
  onAddAnother,
  error,
  hasInvites,
  status,
  onSend,
  onSkip,
}: {
  invites: string[]
  count: number
  onChange: (index: number, value: string) => void
  onClear: (index: number) => void
  onAddAnother: () => void
  error: string
  hasInvites: boolean
  status: EmailStatus
  onSend: () => void
  onSkip: () => void
}) {
  return (
    <main className="page form-page">
      <div className="page-intro">
        <span className="step-count">Step 3 of 3</span>
        <h2>Pass it on, privately</h2>
        <p>
          Invite up to three people. They won’t see who else was invited, and
          you won’t be told if they decline.
        </p>
      </div>
      <div className="invite-list">
        {Array.from({ length: count }).map((_, index) => (
          <div className="invite-field" key={index}>
            <span>{index + 1}</span>
            <input
              aria-label={`Invitation ${index + 1} email`}
              type="email"
              placeholder="Email address"
              value={invites[index]}
              onChange={(event) => onChange(index, event.target.value)}
            />
            {invites[index] && (
              <button onClick={() => onClear(index)} aria-label={`Clear invitation ${index + 1}`}>
                <Icon name="close" size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
      {error && (
        <p className="email-note" role="alert">
          {error}
        </p>
      )}
      {count < 3 && (
        <button className="add-another" onClick={onAddAnother}>
          <Icon name="plus" size={17} /> Add another person
        </button>
      )}
      <div className="quiet-card">
        <Icon name="lock" size={17} />
        <p>
          <strong>Private by design</strong>Your message is sent separately. No
          one can see who accepts, skips, or declines.
        </p>
      </div>
      <div className="bottom-actions dual-actions">
        <Button onClick={onSend} disabled={!hasInvites || status === "sending"}>
          <Icon name="mail" size={18} /> {status === "sending" ? "Sending…" : "Send privately"}
        </Button>
        <Button variant="secondary" onClick={onSkip}>
          Skip
        </Button>
      </div>
    </main>
  )
}
