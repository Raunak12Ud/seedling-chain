import { Button } from "../components/ui/Button"
import { Choice } from "../components/ui/Choice"
import { Icon } from "../components/ui/Icon"

export function ReflectScreen({
  choice,
  onChoice,
  text,
  onText,
  onFinish,
}: {
  choice: string
  onChoice: (value: string) => void
  text: string
  onText: (value: string) => void
  onFinish: (skipped: boolean) => void
}) {
  return (
    <main className="page form-page">
      <div className="page-intro">
        <span className="step-count">Step 3 of 4</span>
        <h2>A quiet moment</h2>
        <p>
          Planting is one way to pass kindness on. Did anything else you could
          do for someone come to mind?
        </p>
      </div>
      <Choice
        options={[
          "Yes, someone came to mind",
          "Not really, and that’s okay",
          "I’d rather not say",
        ]}
        value={choice}
        onChange={onChoice}
      />
      <label className="field-label sp-top" htmlFor="reflect-text">
        Anything you’d like to add (optional)
      </label>
      <textarea
        id="reflect-text"
        className="textarea small-textarea"
        value={text}
        onChange={(event) => onText(event.target.value)}
        placeholder="Only you can see this."
      />
      <div className="bottom-actions dual-actions">
        <Button onClick={() => onFinish(false)}>
          Continue <Icon name="arrow-right" size={18} />
        </Button>
        <Button variant="secondary" onClick={() => onFinish(true)}>
          Skip
        </Button>
      </div>
    </main>
  )
}
