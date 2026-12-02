import { tourSteps } from "../../constants"
import { TutorialArt } from "../art/TutorialArt"
import { Button } from "../ui/Button"

export function TourOverlay({
  step,
  onStep,
  onClose,
}: {
  step: number
  onStep: (step: number) => void
  onClose: () => void
}) {
  const last = step >= tourSteps.length - 1
  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label="Walkthrough">
      <div className="tour-card">
        <TutorialArt step={step} />
        <span className="step-count">
          Step {step + 1} of {tourSteps.length}
        </span>
        <h2>{tourSteps[step].title}</h2>
        <p>{tourSteps[step].text}</p>
        <div className="tour-dots" aria-hidden="true">
          {tourSteps.map((_, index) => (
            <i key={index} className={index === step ? "on" : ""} />
          ))}
        </div>
        <div className="tour-actions">
          <Button variant="ghost" onClick={onClose}>
            Skip
          </Button>
          {step > 0 && (
            <Button variant="secondary" onClick={() => onStep(step - 1)}>
              Back
            </Button>
          )}
          <Button onClick={() => (last ? onClose() : onStep(step + 1))}>
            {last ? "Get started" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  )
}
