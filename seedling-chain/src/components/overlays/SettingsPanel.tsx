import { defaultSettings } from "../../constants"
import type { Profile, SeasonChoice, Settings } from "../../types"
import { Icon } from "../ui/Icon"
import { SettingRow } from "../ui/SettingRow"

export function SettingsPanel({
  settings,
  onSettings,
  onToggle,
  profile,
  profileDraft,
  onProfileDraft,
  profileEditorOpen,
  onOpenProfileEditor,
  onCloseProfileEditor,
  onSaveProfile,
  onDeleteProfile,
  locationStatus,
  onUseLocation,
  confirmDelete,
  onConfirmDelete,
  onDeleteAll,
  onClose,
}: {
  settings: Settings
  onSettings: (updater: (current: Settings) => Settings) => void
  onToggle: (key: "sounds" | "motion" | "decor") => void
  profile: Profile
  profileDraft: Profile
  onProfileDraft: (updater: (current: Profile) => Profile) => void
  profileEditorOpen: boolean
  onOpenProfileEditor: () => void
  onCloseProfileEditor: () => void
  onSaveProfile: () => void
  onDeleteProfile: () => void
  locationStatus: string
  onUseLocation: () => void
  confirmDelete: boolean
  onConfirmDelete: (value: boolean) => void
  onDeleteAll: () => void
  onClose: () => void
}) {
  return (
    <div className="facilitator-overlay" role="dialog" aria-modal="true" aria-label="Settings">
      <button className="overlay-backdrop" onClick={onClose} aria-label="Close settings" />
      <aside className="facilitator-panel">
        <div className="panel-handle" />
        <div className="panel-heading">
          <div>
            <span className="overline">Preferences</span>
            <h3>Settings</h3>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close settings">
            <Icon name="close" />
          </button>
        </div>
        <div className="profile-summary">
          <span className="profile-avatar">
            {profile.name ? profile.name[0].toUpperCase() : <Icon name="user" size={18} />}
          </span>
          <div className="profile-text">
            <strong>{profile.name || "No profile yet"}</strong>
            <small>{profile.email || "Add your name and email"}</small>
            {profile.location && <small>{profile.location}</small>}
          </div>
          <button className="profile-edit-button" onClick={onOpenProfileEditor}>
            {profile.name ? "Edit" : "Create"}
          </button>
        </div>
        {profileEditorOpen && (
          <div className="profile-editor">
            <div className="profile-editor-heading">
              <strong>{profile.name ? "Edit your profile" : "Create your profile"}</strong>
              <span>Name and email are required. Location is optional.</span>
            </div>
            <label className="field-label" htmlFor="profile-name">
              Name
            </label>
            <input
              id="profile-name"
              className="profile-input"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Your name"
              value={profileDraft.name}
              onChange={(event) =>
                onProfileDraft((current) => ({ ...current, name: event.target.value }))
              }
            />
            <label className="field-label" htmlFor="profile-email">
              Email
            </label>
            <input
              id="profile-email"
              className="profile-input"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              value={profileDraft.email}
              onChange={(event) =>
                onProfileDraft((current) => ({ ...current, email: event.target.value }))
              }
            />
            <label className="field-label" htmlFor="profile-location">
              Location <span>(optional)</span>
            </label>
            <input
              id="profile-location"
              className="profile-input"
              type="text"
              autoComplete="address-level2"
              maxLength={120}
              placeholder="City or area"
              value={profileDraft.location}
              onChange={(event) =>
                onProfileDraft((current) => ({ ...current, location: event.target.value }))
              }
            />
            <button className="location-permission-button" onClick={onUseLocation}>
              <Icon name="pin" size={15} /> Use my current location
            </button>
            {locationStatus && (
              <p className="location-status" role="status">
                {locationStatus}
              </p>
            )}
            <p className="profile-privacy-note">
              Your profile is saved only in this browser on this device.
              Location is never requested unless you press the button above.
              No profile data is sent to a server.
            </p>
            <div className="profile-actions">
              {profile.name && (
                <button className="profile-delete-button" onClick={onDeleteProfile}>
                  Delete
                </button>
              )}
              <button className="profile-cancel-button" onClick={onCloseProfileEditor}>
                Cancel
              </button>
              <button className="profile-save-button" onClick={onSaveProfile}>
                Save
              </button>
            </div>
          </div>
        )}
        <SettingRow
          title="Sounds"
          detail="Soft nature sounds when you tap"
          on={settings.sounds}
          onToggle={() => onToggle("sounds")}
        />
        <SettingRow
          title="Animations"
          detail="Falling leaves and gentle movement"
          on={settings.motion}
          onToggle={() => onToggle("motion")}
        />
        <SettingRow
          title="Decorations"
          detail="Background plant, season weather, insects and corner blocks"
          on={settings.decor}
          onToggle={() => onToggle("decor")}
        />
        <div className="settings-row season-row">
          <div>
            <strong>Season</strong>
            <small>Background colour and weather. Auto follows today’s date.</small>
          </div>
        </div>
        <div className="seg" role="group" aria-label="Season">
          {(["auto", "spring", "summer", "autumn", "winter"] as SeasonChoice[]).map((choice) => (
            <button
              key={choice}
              className="seg-btn"
              aria-pressed={settings.season === choice}
              onClick={() => onSettings((current) => ({ ...current, season: choice }))}
            >
              {choice[0].toUpperCase() + choice.slice(1)}
            </button>
          ))}
        </div>
        <button
          className="reset-link"
          onClick={() =>
            onSettings((current) => ({ ...current, sounds: false, motion: false, decor: false }))
          }
        >
          Turn everything off
        </button>
        <button className="reset-link" onClick={() => onSettings(() => defaultSettings)}>
          Turn everything on
        </button>
        {confirmDelete ? (
          <div className="danger-box">
            <p>
              Delete your journal, plantings and study answers from this
              device? This can’t be undone.
            </p>
            <div className="row-actions">
              <button className="mini-link danger" onClick={onDeleteAll}>
                Yes, delete everything
              </button>
              <button className="mini-link" onClick={() => onConfirmDelete(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button className="reset-link danger" onClick={() => onConfirmDelete(true)}>
            Delete all my data
          </button>
        )}
      </aside>
    </div>
  )
}
