import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import { SubNav } from "../components/ui/SubNav"
import type { JournalEntry, Screen } from "../types"

export function JournalScreen({
  journal,
  editingId,
  editText,
  onEditText,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onGo,
  onRecord,
}: {
  journal: JournalEntry[]
  editingId: number | null
  editText: string
  onEditText: (value: string) => void
  onStartEdit: (entry: JournalEntry) => void
  onSaveEdit: () => void
  onCancelEdit: () => void
  onDelete: (id: number) => void
  onGo: (screen: Screen) => void
  onRecord: () => void
}) {
  return (
    <main className="page chain-page">
      <SubNav current="journal" onGo={onGo} />
      <div className="page-intro">
        <span className="step-count">Private</span>
        <h2>Kindness journal</h2>
        <p>
          The kindnesses you’ve noticed. Only you can see this, and it stays on
          this device.
        </p>
      </div>
      {journal.length === 0 ? (
        <div className="empty">
          <Icon name="book" size={28} />
          <p>No entries yet. Notice a kindness when you’re ready.</p>
          <Button onClick={onRecord}>Record a kindness</Button>
        </div>
      ) : (
        <div className="journal-list">
          {journal.map((entry) => (
            <article className="journal-card" key={entry.id}>
              <time>{entry.date}</time>
              {editingId === entry.id ? (
                <>
                  <textarea
                    className="textarea small-textarea"
                    value={editText}
                    onChange={(event) => onEditText(event.target.value)}
                    aria-label="Edit entry"
                  />
                  <div className="row-actions">
                    <button className="mini-link" onClick={onSaveEdit} disabled={!editText.trim()}>
                      Save
                    </button>
                    <button className="mini-link" onClick={onCancelEdit}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p>{entry.text}</p>
                  {entry.photo && (
                    <img className="entry-photo" src={entry.photo} alt="Photo from this planting" />
                  )}
                  <div className="row-actions">
                    <button className="mini-link" onClick={() => onStartEdit(entry)}>
                      Edit
                    </button>
                    <button className="mini-link" onClick={() => onDelete(entry.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
