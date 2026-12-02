import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"

export function DeclinedScreen({ onHome }: { onHome: () => void }) {
  return (
    <main className="page centered-page">
      <div className="declined-icon">
        <Icon name="leaf" size={30} />
      </div>
      <h2>That’s completely okay.</h2>
      <p>
        Nothing is sent back. They won’t be notified, and there’s nothing more
        for you to do.
      </p>
      <div className="stacked-actions">
        <Button variant="secondary" onClick={onHome}>
          Return home
        </Button>
      </div>
    </main>
  )
}
