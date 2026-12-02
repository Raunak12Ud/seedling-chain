import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"

export function RecordScreen({
  kindness,
  onKindness,
  onContinue,
}: {
  kindness: string
  onKindness: (value: string) => void
  onContinue: () => void
}) {
  return (
    <main className="page form-page">
      <div className="page-intro">
        <span className="step-count">Step 1 of 3</span>
        <h2>Record a kindness</h2>
        <p>Write only what feels comfortable. This won’t be shown in the chain.</p>
      </div>
      <label className="field-label" htmlFor="kindness">
        What happened?
      </label>
      <textarea
        id="kindness"
        className="textarea large-textarea"
        value={kindness}
        onChange={(event) => onKindness(event.target.value)}
        placeholder="A classmate stayed late to help me study…"
        autoFocus
      />
      <div className="bottom-actions">
        <Button onClick={onContinue} disabled={!kindness.trim()}>
          Continue to planting <Icon name="arrow-right" size={18} />
        </Button>
      </div>
    </main>
  )
}
