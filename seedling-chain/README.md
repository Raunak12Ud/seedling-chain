# Seedling Chain

A private kindness-sharing app: record a kindness, plant something, invite people
privately, and follow a gentle chain of planted acts. React 19 + Vite + Tailwind CSS v4.

```bash
npm install     # or: pnpm install
npm run dev
npm run build
```

## Structure

```
src/
  App.tsx                  composition root: wires the controller to the components
  types.ts  constants.ts   shared types, config (EmailJS keys), copy and storage keys
  hooks/
    useSeedling.ts         the controller: all state + actions
    useToast.ts            toast state
    useLeaves.ts           falling-leaf particles
  lib/                     storage, sound, email, csv, date, image, chain builder
  screens/                 13 standalone screens (props in, callbacks out)
  components/
    ui/                    Icon, Button, Choice, Scale, SettingRow, SubNav, TabBar,
                           AppHeader, ScreenFrame, Toast, StudyBanner
    art/                   PlantArt, TutorialArt
    decor/                 SeasonLayer, Watermark, Pixels, LeafLayer
    overlays/              TourOverlay, StudyOverlay, SettingsPanel, FacilitatorPanel
    BranchBar.tsx  ChainEntry.tsx
```

Email invitations use EmailJS; set your own keys in `src/constants.ts`.

## How the referral chain works

Each invitation email contains a personal link (`/?invite=<payload>`). The payload holds the
plantings so far (type, optional note, day), never emails, names, photos or the private kindness text.

1. Person A plants and invites B. B's link carries `[A]`.
2. B opens it, sees the chain, plants, and is sent to the invite screen. B's link carries `[A, B]`.
3. B invites C, and so on. Links keep the latest 12 plantings; the full count is kept separately.

There is no server: the chain travels inside the links. Declines stay private and a sender never
learns what happens to an invitation. `src/lib/invite.ts` has the encode/decode/validation logic.
Links must point at your deployed site (not `localhost`) for other people to open them.

EmailJS template: `{{message}}` already ends with the link. `{{link}}`, `{{invite_link}}`,
`{{from_name}}` and `{{chain_length}}` are also sent. If your template shows `{{link}}` itself,
set `LINK_IN_MESSAGE = false` in `src/constants.ts` so the link is not shown twice.
