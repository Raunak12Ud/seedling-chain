import type { ReactNode } from "react"
import { BranchBar } from "./components/BranchBar"
import { LeafLayer } from "./components/decor/LeafLayer"
import { Pixels } from "./components/decor/Pixels"
import { SeasonLayer } from "./components/decor/SeasonLayer"
import { Watermark } from "./components/decor/Watermark"
import { FacilitatorPanel } from "./components/overlays/FacilitatorPanel"
import { SettingsPanel } from "./components/overlays/SettingsPanel"
import { StudyOverlay } from "./components/overlays/StudyOverlay"
import { TourOverlay } from "./components/overlays/TourOverlay"
import { ScreenFrame } from "./components/ui/ScreenFrame"
import { StudyBanner } from "./components/ui/StudyBanner"
import { TabBar } from "./components/ui/TabBar"
import { Toast } from "./components/ui/Toast"
import { useSeedling } from "./hooks/useSeedling"
import {
  ChainScreen,
  DeclinedScreen,
  HomeScreen,
  InviteScreen,
  JournalScreen,
  LearnScreen,
  MessagesScreen,
  PlantScreen,
  PlantingsScreen,
  ReceiveScreen,
  RecordScreen,
  ReflectScreen,
  SentScreen,
} from "./screens"

export default function App() {
  const app = useSeedling()
  const { screen, go, goHome, study, taskRun } = app

  const frame = (children: ReactNode, onBack?: () => void) => (
    <ScreenFrame onLogo={app.onLogo} onBack={onBack}>
      {children}
    </ScreenFrame>
  )

  return (
    <div
      className={`app-shell season-${app.season} ${app.settings.motion ? "" : "no-motion"} ${
        app.settings.decor ? "" : "no-decor"
      } ${app.showTabs ? "with-tabs" : ""} ${taskRun ? "task-on" : ""} ${
        study.active ? "studying" : ""
      }`}
      onClickCapture={app.onShellClick}
    >
      <Toast message={app.toastMessage} toastKey={app.toastKey} onClose={app.dismissToast} />

      {taskRun && (
        <StudyBanner
          task={taskRun.n}
          clock={app.clock}
          onFinish={() => app.finishTask(taskRun.n, false)}
        />
      )}

      <div className="mobile-page">
        {screen === "home" && (
          <ScreenFrame
            onLogo={app.onLogo}
            onLongPress={app.startLogoPress}
            onLongPressCancel={app.stopLogoPress}
          >
            <HomeScreen profileName={app.profile.name} onRecord={app.startRecording} />
          </ScreenFrame>
        )}

        {screen === "record" &&
          frame(
            <RecordScreen
              kindness={app.kindness}
              onKindness={app.setKindness}
              onContinue={() => app.beginPlant("kindness")}
            />,
            goHome,
          )}

        {screen === "plant" &&
          frame(
            <PlantScreen
              origin={app.plantOrigin}
              selectedPlant={app.selectedPlant}
              onSelectPlant={app.choosePlant}
              note={app.plantNote}
              onNote={app.setPlantNote}
              photo={app.photo}
              onPhoto={(event) => void app.handlePhoto(event)}
              onRemovePhoto={() => app.setPhoto(null)}
              onSubmit={app.submitPlant}
            />,
            () =>
              go(
                app.plantOrigin === "maya"
                  ? app.activeSeed
                    ? "receive"
                    : "home"
                  : "record",
              ),
          )}

        {screen === "reflect" &&
          frame(
            <ReflectScreen
              choice={app.reflectChoice}
              onChoice={app.setReflectChoice}
              text={app.reflectText}
              onText={app.setReflectText}
              onFinish={app.finishReflection}
            />,
            () => go("plant"),
          )}

        {screen === "invite" &&
          frame(
            <InviteScreen
              invites={app.invites}
              count={app.inviteCount}
              onChange={(index, value) => {
                app.setInviteAt(index, value)
                app.setEmailError("")
              }}
              onClear={(index) => app.setInviteAt(index, "")}
              onAddAnother={() => app.setInviteCount((count) => count + 1)}
              error={app.emailError}
              hasInvites={!!app.hasInvites}
              status={app.emailStatus}
              onSend={() => void app.sendInvites()}
              onSkip={app.skipInvites}
            />,
            () => go("plant"),
          )}

        {screen === "sent" &&
          frame(
            <SentScreen
              status={app.emailStatus}
              demo={app.demoSend}
              unsentCount={app.unsent.length}
              mailtoHref={app.mailtoHref()}
              canCopyLink={app.canCopyInviteLink}
              onCopyLink={() => void app.copyInviteLink()}
              onSeeChain={() => go("chain")}
              onHome={goHome}
            />,
          )}

        {screen === "receive" &&
          frame(
            <ReceiveScreen
              chainCount={(app.activeSeed ?? app.inbox[0])?.total}
              onAccept={() => app.acceptSeed()}
              onLater={app.laterSeed}
              onDecline={() => app.declineSeed()}
            />,
            goHome,
          )}

        {screen === "declined" && frame(<DeclinedScreen onHome={goHome} />)}

        {screen === "chain" &&
          frame(
            <ChainScreen
              trunk={app.chain.trunk}
              roots={app.chain.roots}
              count={app.chain.count}
              onGo={go}
            />,
          )}

        {screen === "messages" &&
          frame(
            <MessagesScreen
              inbox={app.inbox}
              onAccept={app.acceptSeed}
              onLater={app.laterSeed}
              onDecline={app.declineSeed}
            />,
          )}

        {screen === "plantings" &&
          frame(
            <PlantingsScreen
              plantings={app.plantings}
              onGo={go}
              onRecord={app.startRecording}
              onRemove={app.removePlanting}
            />,
          )}

        {screen === "journal" &&
          frame(
            <JournalScreen
              journal={app.journal}
              editingId={app.editingId}
              editText={app.editText}
              onEditText={app.setEditText}
              onStartEdit={app.startEdit}
              onSaveEdit={app.saveEdit}
              onCancelEdit={() => app.setEditingId(null)}
              onDelete={app.deleteJournalEntry}
              onGo={go}
              onRecord={app.startRecording}
            />,
          )}

        {screen === "learn" && frame(<LearnScreen onPlayTour={app.openTour} />)}
      </div>

      {app.showTabs && (
        <TabBar
          current={screen}
          onGo={go}
          onOpenSettings={() => app.setSettingsOpen(true)}
        />
      )}

      <SeasonLayer season={app.season} />
      <Watermark />
      <Pixels />
      <LeafLayer leaves={app.leaves} />

      {app.branch && <BranchBar notice={app.branch} onClose={() => app.setBranch(null)} />}

      {app.tourOpen && (
        <TourOverlay step={app.tourStep} onStep={app.setTourStep} onClose={app.closeTour} />
      )}

      <StudyOverlay
        study={study}
        step={app.studyStep}
        task={app.studyTask}
        setStudy={app.setStudy}
        onStep={app.setStudyStep}
        onTask={app.setStudyTask}
        onStartTask={app.startTask}
        onDownloadCsv={app.downloadCsv}
        onCopyCsv={app.copyCsv}
        onEnd={app.endStudy}
      />

      {app.settingsOpen && (
        <SettingsPanel
          settings={app.settings}
          onSettings={app.setSettings}
          onToggle={app.toggleSetting}
          profile={app.profile}
          profileDraft={app.profileDraft}
          onProfileDraft={app.setProfileDraft}
          profileEditorOpen={app.profileEditorOpen}
          onOpenProfileEditor={app.openProfileEditor}
          onCloseProfileEditor={() => app.setProfileEditorOpen(false)}
          onSaveProfile={app.saveProfile}
          onDeleteProfile={app.deleteProfile}
          locationStatus={app.locationStatus}
          onUseLocation={app.useCurrentLocation}
          confirmDelete={app.confirmDelete}
          onConfirmDelete={app.setConfirmDelete}
          onDeleteAll={app.deleteAllData}
          onClose={app.closeSettings}
        />
      )}

      {app.facilitatorOpen && (
        <FacilitatorPanel
          simulatedPlant={app.simulatedPlant}
          studyActive={study.active}
          onSimulatePlant={app.simulateInviteePlanting}
          onResetSimulation={() => app.setSimulatedPlant(false)}
          onStartStudy={app.beginStudy}
          onEndStudy={app.endStudy}
          onCopyLog={app.copyEventLog}
          onResetAll={app.resetAll}
          onClose={() => app.setFacilitatorOpen(false)}
        />
      )}
    </div>
  )
}
