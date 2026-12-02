import { studyTasks } from "../../constants"
import type { StudyData, StudyStep } from "../../types"
import { Button } from "../ui/Button"
import { Choice } from "../ui/Choice"
import { Scale } from "../ui/Scale"

type SetStudy = (updater: (current: StudyData) => StudyData) => void

export function StudyOverlay({
  study,
  step,
  task,
  setStudy,
  onStep,
  onTask,
  onStartTask,
  onDownloadCsv,
  onCopyCsv,
  onEnd,
}: {
  study: StudyData
  step: StudyStep | null
  task: number
  setStudy: SetStudy
  onStep: (step: StudyStep) => void
  onTask: (task: number) => void
  onStartTask: (task: number) => void
  onDownloadCsv: () => void
  onCopyCsv: () => void
  onEnd: () => void
}) {
  if (!study.active || !step) return null
  const setBg = (key: string, value: string) =>
    setStudy((c) => ({ ...c, bg: { ...c.bg, [key]: value } }))
  const setExit = (key: string, value: string) =>
    setStudy((c) => ({ ...c, exit: { ...c.exit, [key]: value } }))
  return (
    <div className="study-overlay" role="dialog" aria-modal="true">
      <div className="study-card">
        {step === "consent" && (
          <>
            <span className="step-count">Study · consent</span>
            <h2>Before we begin</h2>
            <p>
              This is a student research prototype about passing kindness on.
              We record your taps, how long things take, and your answers,
              linked only to a participant ID. Invitations in this study are
              simulated, so nothing is actually emailed. You can stop at any
              time without giving a reason and ask us to delete your data.
              Please don’t enter real names or private details.
            </p>
            <label className="check">
              <input
                type="checkbox"
                checked={study.consent}
                onChange={(event) =>
                  setStudy((c) => ({ ...c, consent: event.target.checked }))
                }
              />
              I have read this and agree to take part.
            </label>
            <label className="field-label" htmlFor="pid">
              Participant ID (given to you by the researcher)
            </label>
            <input
              id="pid"
              className="textarea"
              value={study.pid}
              onChange={(event) => setStudy((c) => ({ ...c, pid: event.target.value }))}
              placeholder="For example P01"
            />
            <Button
              disabled={!study.consent || !study.pid.trim()}
              onClick={() => onStep("background")}
            >
              Continue
            </Button>
          </>
        )}
        {step === "background" && (
          <>
            <span className="step-count">Study · about you</span>
            <h2>A few quick questions</h2>
            <span className="field-label">Your age range</span>
            <Choice
              options={["18–20", "21–23", "24–25", "Other"]}
              value={study.bg.age}
              onChange={(value) => setBg("age", value)}
            />
            <span className="field-label sp-top">
              How often do you use habit or wellbeing apps?
            </span>
            <Choice
              options={["Never", "Sometimes", "Often"]}
              value={study.bg.apps}
              onChange={(value) => setBg("apps", value)}
            />
            <span className="field-label sp-top">How often do you look after plants?</span>
            <Choice
              options={["Never", "Sometimes", "Often"]}
              value={study.bg.plants}
              onChange={(value) => setBg("plants", value)}
            />
            <Button
              disabled={!study.bg.age || !study.bg.apps || !study.bg.plants}
              onClick={() => onStep("brief")}
            >
              Continue
            </Button>
          </>
        )}
        {step === "brief" && (
          <>
            <span className="step-count">Study · instructions</span>
            <h2>How this works</h2>
            <p>
              You’ll do three short tasks. There are no right or wrong
              answers, and we’re testing the app, not you. Please say what
              you’re thinking out loud as you go. The researcher won’t give
              hints during a task. You can stop at any time.
            </p>
            <Button onClick={() => onStep("task")}>Start</Button>
          </>
        )}
        {step === "task" && (
          <>
            <span className="step-count">Task {task} of 3</span>
            <h2>Your scenario</h2>
            <p className="scenario">{studyTasks[task - 1]}</p>
            <Button onClick={() => onStartTask(task)}>Start task</Button>
          </>
        )}
        {step === "rating" && (
          <>
            <span className="step-count">Task {task} of 3 · done</span>
            <h2>How was that?</h2>
            <span className="field-label">How easy was this task?</span>
            <Scale
              value={study.ease[task]}
              onChange={(value) =>
                setStudy((c) => ({ ...c, ease: { ...c.ease, [task]: value } }))
              }
              low="Very hard"
              high="Very easy"
            />
            {task >= 2 && (
              <>
                <span className="field-label sp-top">
                  How pressured did the invitation feel?
                </span>
                <Scale
                  value={study.pressure[task]}
                  onChange={(value) =>
                    setStudy((c) => ({
                      ...c,
                      pressure: { ...c.pressure, [task]: value },
                    }))
                  }
                  low="Not at all"
                  high="Very pressured"
                />
              </>
            )}
            <Button
              disabled={!study.ease[task] || (task >= 2 && !study.pressure[task])}
              onClick={() => {
                if (task < 3) {
                  onTask(task + 1)
                  onStep("task")
                } else onStep("exit")
              }}
            >
              Next
            </Button>
          </>
        )}
        {step === "exit" && (
          <>
            <span className="step-count">Study · last questions</span>
            <h2>Your overall view</h2>
            <span className="field-label">The invitation felt sincere and optional.</span>
            <Scale
              value={Number(study.exit.sincere) || undefined}
              onChange={(value) => setExit("sincere", String(value))}
              low="Strongly disagree"
              high="Strongly agree"
            />
            <span className="field-label sp-top">
              Planting felt like a sincere way to pass kindness on.
            </span>
            <Scale
              value={Number(study.exit.planting) || undefined}
              onChange={(value) => setExit("planting", String(value))}
              low="Strongly disagree"
              high="Strongly agree"
            />
            <label className="field-label sp-top" htmlFor="comments">
              Anything else you’d like to tell us?
            </label>
            <textarea
              id="comments"
              className="textarea small-textarea"
              value={study.exit.comments ?? ""}
              onChange={(event) => setExit("comments", event.target.value)}
            />
            <Button
              disabled={!study.exit.sincere || !study.exit.planting}
              onClick={() => onStep("done")}
            >
              Finish
            </Button>
          </>
        )}
        {step === "done" && (
          <>
            <span className="step-count">Study · complete</span>
            <h2>Thank you</h2>
            <p>That’s everything. The researcher can export your answers now.</p>
            <Button onClick={onDownloadCsv}>Download results (CSV)</Button>
            <Button variant="secondary" onClick={onCopyCsv}>
              Copy results
            </Button>
            <Button variant="ghost" onClick={onEnd}>
              Close study mode
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
