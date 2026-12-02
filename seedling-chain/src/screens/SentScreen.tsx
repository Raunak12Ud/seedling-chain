import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import type { EmailStatus } from "../types"

function sentMessage(status: EmailStatus, demo: boolean) {
  if (status === "sent")
    return demo
      ? "Your invitation was sent privately. (In this study, nothing is actually emailed.)"
      : "Your invitation was sent privately. What happens next is entirely theirs."
  if (status === "partial")
    return "Some invitations were sent privately. The others didn’t go through, but you can send them yourself from your email app."
  if (status === "failed")
    return "We couldn’t send the invitation automatically. You can send it yourself from your email app."
  if (status === "manual")
    return "Nothing has been sent yet. You can send the invitation yourself from your email app, and it stays private."
  return "Your planting is now part of the chain. Nothing else is expected of you."
}

export function SentScreen({
  status,
  demo,
  unsentCount,
  mailtoHref,
  canCopyLink,
  onCopyLink,
  onSeeChain,
  onHome,
}: {
  status: EmailStatus
  demo: boolean
  unsentCount: number
  mailtoHref: string
  canCopyLink: boolean
  onCopyLink: () => void
  onSeeChain: () => void
  onHome: () => void
}) {
  return (
    <main className="page centered-page">
      <div className="success-illustration">
        <div className="ground-line" />
        <span className="success-plant">
          <Icon name="sprout" size={50} />
        </span>
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
      </div>
      <span className="soft-label">Planted with care</span>
      <h2>Your kindness has taken root</h2>
      <p>{sentMessage(status, demo)}</p>
      <div className="stacked-actions">
        {unsentCount > 0 && (
          <a className="button button-secondary" href={mailtoHref}>
            <Icon name="mail" size={18} /> Open my email app
          </a>
        )}
        {canCopyLink && (
          <Button variant="secondary" onClick={onCopyLink}>
            <Icon name="link" size={18} /> Copy my invitation link
          </Button>
        )}
        <Button onClick={onSeeChain}>
          See the chain <Icon name="arrow-right" size={18} />
        </Button>
        <Button variant="ghost" onClick={onHome}>
          Back to home
        </Button>
      </div>
    </main>
  )
}
