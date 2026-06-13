# TalkMandarin 学中文

A speaking-first Mandarin learning app for families. This is a **UI-only prototype**:
everything runs locally, with **zero external network calls**. Audio playback,
speech recognition, accounts, and external resource links are all clearly-labeled
stubs, ready to be wired up to real services later.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Project structure

```
src/
├── data/                  Lesson content (vocab + session cards)
│   ├── types.ts           Core data model (VocabItem, SessionCard union, Lesson)
│   └── lessons/           Sample lessons (greetings, numbers & animals)
├── constants/
│   └── toneColors.ts       Tone-color convention (red/orange/green/blue/gray)
├── components/
│   ├── shared/             PinyinDisplay, MicButton, FeedbackState, etc.
│   └── cards/               One component per session card type
├── state/
│   ├── SessionContext.tsx   Sequences a lesson's cards into a session
│   ├── PersonaContext.tsx   Young learner / parent & child / teen-adult
│   └── SettingsContext.tsx  Session length, sound, reduced motion (persisted)
├── stubs/                   Placeholder integrations (see below)
└── screens/                 HomeScreen, SessionScreen, CompletionScreen, ParentAreaScreen
```

## Stub integration points

These modules define the stable contracts where real implementations will be
plugged in later. Each is intentionally isolated so it can be swapped without
touching UI code.

- **`src/stubs/audio.ts`** - `playAudio(ref: AudioRef)` logs to the console and
  resolves after a short delay. Swap the body for real `<audio>` playback or a
  TTS API. `usePlayAudio()` wraps it and respects the Parent Area sound toggle.
- **`src/stubs/speechRecognition.ts`** - `useSpeechRecognition()` returns
  `{ state, result, start, stop, reset }` with a canned transcript. Replace the
  internals with the Web Speech API or a cloud recognition service - the hook's
  shape is the contract consumed by every speaking card.
- **`src/stubs/auth.tsx`** - `AuthProvider` / `useAuth()` start the app signed in
  as a canned "Guest Family" user. `signIn`/`signOut` are visual no-ops ready for
  a real auth provider.
- **`src/stubs/links.ts`** - `RESOURCE_LINKS`, rendered via `StubLink`
  (`src/components/shared/StubLink.tsx`). These render as disabled,
  "Coming soon" buttons rather than real `<a>` links - update `StubLink` once
  real destinations exist.

## Tone color convention

Pinyin syllables are colored by tone in `src/constants/toneColors.ts`
(and mirrored in the `@theme` block in `src/index.css`):

| Tone | Color | Hex |
|---|---|---|
| 1 (flat) | Red | `#e74c3c` |
| 2 (rising) | Amber | `#b45309` |
| 3 (dipping) | Green | `#27ae60` |
| 4 (falling) | Blue | `#2980b9` |
| 5 (neutral) | Gray | `#7f8c8d` |

Color is always paired with the tone-mark diacritic and an `aria-label`/`title`,
so it's never the only way tone information is conveyed.

## Adding a lesson

Add a new file under `src/data/lessons/`, export a `Lesson` (vocab + cards), and
register it in `src/data/index.ts`'s `ALL_LESSONS` array. The `SessionCard` union
in `src/data/types.ts` covers all 7 card types: listen-repeat, speak-phrase,
free-speak, true-false, multiple-choice-meaning, multiple-choice-image, and
tap-to-pair.
