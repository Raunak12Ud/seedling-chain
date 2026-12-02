import type { ChangeEvent } from "react"
import { plantOptions } from "../constants"
import { Button } from "../components/ui/Button"
import { Icon } from "../components/ui/Icon"
import type { PhotoSelection, PlantOrigin } from "../types"

export function PlantScreen({
  origin,
  selectedPlant,
  onSelectPlant,
  note,
  onNote,
  photo,
  onPhoto,
  onRemovePhoto,
  onSubmit,
}: {
  origin: PlantOrigin
  selectedPlant: string
  onSelectPlant: (title: string) => void
  note: string
  onNote: (value: string) => void
  photo: PhotoSelection | null
  onPhoto: (event: ChangeEvent<HTMLInputElement>) => void
  onRemovePhoto: () => void
  onSubmit: () => void
}) {
  return (
    <main className="page form-page plant-page">
      <div className="page-intro">
        <span className="step-count">
          {origin === "maya" ? "Your response" : "Step 2 of 3"}
        </span>
        <h2>Plant something</h2>
        <p>Choose something that suits your space, time, and energy.</p>
      </div>
      <div className="option-list" role="radiogroup" aria-label="Planting options">
        {plantOptions.map((option) => (
          <button
            key={option.title}
            className={`plant-option ${selectedPlant === option.title ? "selected" : ""}`}
            onClick={() => onSelectPlant(option.title)}
            role="radio"
            aria-checked={selectedPlant === option.title}
          >
            <span className="plant-icon">
              <Icon name={option.icon} size={21} />
            </span>
            <span className="plant-option-copy">
              <strong>{option.title}</strong>
              <small>{option.detail}</small>
            </span>
            <span className="radio-dot">{selectedPlant === option.title && <i />}</span>
          </button>
        ))}
      </div>
      <div className="optional-heading">
        <label className="field-label" htmlFor="plant-note">
          A note about your planting
        </label>
        <span>Optional</span>
      </div>
      <textarea
        id="plant-note"
        className="textarea small-textarea"
        value={note}
        onChange={(event) => onNote(event.target.value)}
        placeholder="Where it’s planted, what you chose…"
      />
      <div className="optional-heading photo-heading">
        <span className="field-label">Add a photo</span>
        <span>Optional</span>
      </div>
      {photo ? (
        <div className="photo-preview">
          <img src={photo.url} alt="Selected planting" />
          <div>
            <strong>Photo added</strong>
            <span>{photo.name}</span>
          </div>
          <button onClick={onRemovePhoto} aria-label="Remove photo">
            <Icon name="close" size={17} />
          </button>
        </div>
      ) : (
        <label className="photo-upload">
          <Icon name="image" size={20} />
          <span>Choose a photo</span>
          <input type="file" accept="image/*" onChange={onPhoto} />
        </label>
      )}
      <p className="privacy-note">
        <Icon name="lock" size={14} /> Your planting type, note and date travel with your
        invitation. Photos stay on your device.
      </p>
      <div className="bottom-actions">
        <Button onClick={onSubmit} disabled={!selectedPlant}>
          {origin === "maya" ? "Add to the chain" : "Continue"}{" "}
          <Icon name="arrow-right" size={18} />
        </Button>
      </div>
    </main>
  )
}
