import { tourSteps } from "../constants"
import { TutorialArt } from "../components/art/TutorialArt"
import { Button } from "../components/ui/Button"

export function LearnScreen({ onPlayTour }: { onPlayTour: () => void }) {
  return (
    <main className="page chain-page">
      <div className="page-intro">
        <span className="step-count">Beginner guide</span>
        <h2>How Seedling Chain works</h2>
        <p>
          Four small steps. Nothing here is ever required, and you can stop at
          any point.
        </p>
      </div>
      <Button onClick={onPlayTour}>Play the walkthrough</Button>
      <div className="learn-list">
        {tourSteps.map((item, index) => (
          <section className="learn-card" key={item.title}>
            <TutorialArt step={index} />
            <h3>
              {index + 1}. {item.title}
            </h3>
            <p>{item.text}</p>
          </section>
        ))}
      </div>
      <div className="faq">
        <h3>Good to know</h3>
        <details>
          <summary>What counts as a kindness?</summary>
          <p>
            Anything that helped you: money, time, a skill, or simply someone’s
            attention. No kindness is ranked above another.
          </p>
        </details>
        <details>
          <summary>Do I have to invite anyone?</summary>
          <p>No. Skipping is always fine, and the chain is allowed to end.</p>
        </details>
        <details>
          <summary>Who can see what I write?</summary>
          <p>
            Only you. Your journal and plantings stay on this device, and you
            can delete everything in Settings.
          </p>
        </details>
        <details>
          <summary>Where do seeds from friends appear?</summary>
          <p>
            Under Messages in the bottom bar. You can answer whenever you like,
            or not at all.
          </p>
        </details>
      </div>
    </main>
  )
}
