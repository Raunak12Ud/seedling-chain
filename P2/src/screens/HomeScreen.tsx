import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"

export function HomeScreen({
  profileName,
  onRecord,
}: {
  profileName?: string
  onRecord: () => void
}) {
  return (
    <main className="page home-page">
      <section className="hero">
        <div className="eyebrow">
          {profileName ? `Welcome, ${profileName}` : "Kindness, made visible"}
        </div>
        <h1>
          Do something kind.
          <br />
          Plant something real.
        </h1>
        <p>
          Seedling Chain turns a quiet act of kindness into a living
          chain—without scores, pressure, or public attention.
        </p>
        <Button onClick={onRecord}>
          Record a kindness <Icon name="arrow-right" size={18} />
        </Button>
      </section>

      <section className="how-section">
        <span className="section-label">How it grows</span>
        <div className="steps">
          <div className="step">
            <span>1</span>
            <p>
              <strong>Notice</strong>A kindness you received
            </p>
          </div>
          <div className="step-line" />
          <div className="step">
            <span>2</span>
            <p>
              <strong>Plant</strong>Something living
            </p>
          </div>
          <div className="step-line" />
          <div className="step">
            <span>3</span>
            <p>
              <strong>Invite</strong>Someone privately
            </p>
          </div>
        </div>
      </section>
      <p className="privacy-note">
        <Icon name="lock" size={14} /> Kindness stays personal. Only planted
        things join the chain.
      </p>
    </main>
  )
}
