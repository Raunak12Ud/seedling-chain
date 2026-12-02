import { emailConfigured } from "../../constants"
import { Button } from "../ui/Button"
import { Icon } from "../ui/Icon"

export function FacilitatorPanel({
  simulatedPlant,
  studyActive,
  onSimulatePlant,
  onResetSimulation,
  onStartStudy,
  onEndStudy,
  onCopyLog,
  onResetAll,
  onClose,
}: {
  simulatedPlant: boolean
  studyActive: boolean
  onSimulatePlant: () => void
  onResetSimulation: () => void
  onStartStudy: () => void
  onEndStudy: () => void
  onCopyLog: () => void
  onResetAll: () => void
  onClose: () => void
}) {
  return (
    <div className="facilitator-overlay" role="dialog" aria-modal="true" aria-label="Facilitator panel">
      <button className="overlay-backdrop" onClick={onClose} aria-label="Close panel" />
      <aside className="facilitator-panel">
        <div className="panel-handle" />
        <div className="panel-heading">
          <div>
            <span className="overline">Prototype tools</span>
            <h3>Facilitator panel</h3>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close panel">
            <Icon name="close" />
          </button>
        </div>
        <p>
          Simulate an invitee choosing to plant. No declined or pending state
          will appear in the chain.
        </p>
        <div className="simulation-state">
          <span className={simulatedPlant ? "active-dot" : ""}>
            <Icon name={simulatedPlant ? "check" : "mail"} size={17} />
          </span>
          <div>
            <strong>{simulatedPlant ? "Invitee planted" : "Invitation delivered"}</strong>
            <small>
              {simulatedPlant
                ? "New growth is visible in the chain"
                : "Waiting only for this demonstration"}
            </small>
          </div>
        </div>
        <div className="simulation-state">
          <span className={emailConfigured ? "active-dot" : ""}>
            <Icon name="mail" size={17} />
          </span>
          <div>
            <strong>
              {emailConfigured ? "Email service connected" : "Email service not set up"}
            </strong>
            <small>
              {emailConfigured
                ? "Invitations are sent to real addresses"
                : "Invitations open the person’s own email app"}
            </small>
          </div>
        </div>
        <Button onClick={onSimulatePlant}>Simulate invitee planting</Button>
        {studyActive ? (
          <Button variant="secondary" onClick={onEndStudy}>
            Exit study mode
          </Button>
        ) : (
          <Button variant="secondary" onClick={onStartStudy}>
            Start study mode
          </Button>
        )}
        <Button variant="secondary" onClick={onCopyLog}>
          Copy event log
        </Button>
        {simulatedPlant && (
          <button className="reset-link" onClick={onResetSimulation}>
            Reset simulation
          </button>
        )}
        <button className="reset-link" onClick={onResetAll}>
          Reset whole prototype
        </button>
      </aside>
    </div>
  )
}
