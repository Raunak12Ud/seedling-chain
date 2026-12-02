export function StudyBanner({
  task,
  clock,
  onFinish,
}: {
  task: number
  clock: string
  onFinish: () => void
}) {
  return (
    <div className="study-banner">
      <span>
        Task {task} · {clock}
      </span>
      <button onClick={onFinish} aria-label="I'm finished with this task">
        I’m finished
      </button>
    </div>
  )
}
