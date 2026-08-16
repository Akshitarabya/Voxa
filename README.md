# Voxa — Real-Time Speech Translation Engine

A browser-based app that listens to live speech, transcribes it in real time (with interim/partial results as you speak), and translates it into a selected target language — no backend, no installs, runs entirely client-side.

## What it does

1. User clicks **Start Mic** — the browser's native Web Speech API begins continuous listening.
2. As the user speaks, the transcript updates live in the UI, including partial ("interim") results — you see text appear before you finish a sentence.
3. Every time the transcript updates, the current text is sent to the MyMemory Translation API and translated into the selected target language.
4. Both the original transcript and the translated text are shown side by side.

**Note on language direction:** speech recognition is currently fixed to English (`en-US`) — the app listens for English speech and translates it into the language selected in the dropdown (Hindi, French, English, or Spanish). It is not a "speak any language" tool in its current form.

## Tech stack

- **React 19** — component state and UI rendering
- **Vite** — dev server and build tooling
- **Tailwind CSS** (configured via PostCSS) — utility classes available; current UI primarily uses custom CSS in `index.css`
- **Web Speech API** (`window.SpeechRecognition` / `window.webkitSpeechRecognition`) — browser-native, continuous speech-to-text with interim results, no API key or server round-trip needed for transcription
- **MyMemory Translation API** (`api.mymemory.translated.net`) — free public REST API used for text translation

## Architecture

```
App.jsx
├── state: transcript, language (target language, default "hi")
├── TranscriptPanel.jsx
│   ├── useRef → holds the SpeechRecognition instance across renders
│   ├── useEffect → creates and configures the recognition instance once on mount
│   ├── useState → local listening flag, local transcript text
│   └── onresult handler → rebuilds text from event.resultIndex onward, lifts it up via setTranscript prop
└── TranslationPanel.jsx
    ├── useState → holds translated text
    └── useEffect → fires a fetch to MyMemory whenever transcript or language changes
```

React hooks used: `useState` (component state across all three components), `useEffect` (speech recognition setup, translation API calls), `useRef` (persisting the SpeechRecognition instance without triggering re-renders).

A `Header.jsx` component exists in the codebase with a Tailwind-styled language selector, but it is not currently wired into `App.jsx` — the language dropdown is instead handled inline within `App.jsx`.

## Project structure

```
src/
├── App.jsx                    # Root component, holds shared state
├── main.jsx                   # React entry point
├── index.css                  # Custom styling (cards, buttons, gradient logo)
├── components/
│   ├── TranscriptPanel.jsx    # Mic control + live speech-to-text
│   ├── TranslationPanel.jsx   # Fetches and displays translated text
│   └── Header.jsx             # Alternate header/selector (currently unused)
```

## Running locally

```bash
npm install
npm run dev       # starts Vite dev server
npm run build      # production build
npm run preview    # preview the production build
npm run lint        # ESLint
```

No environment variables or API keys are required — the MyMemory API is called directly from the client on its free public endpoint.

## Known limitations / not yet handled

- **Speech input is fixed to English (`en-US`)** — cannot currently transcribe speech in other languages, only translate English speech into other languages.
- **No debouncing/throttling on translation calls** — because `interimResults` is enabled, the transcript updates frequently while speaking, and each update currently triggers a new translation API call.
- **No error handling around the translation fetch** — a failed request or unexpected API response shape is not currently caught.
- **No explicit cleanup of the SpeechRecognition instance** on component unmount.
- **No automated tests** currently included in the project.
- **Browser support**: relies on `SpeechRecognition` / `webkitSpeechRecognition`; on unsupported browsers, the app currently shows a plain `alert()` with no fallback UI.

## Possible next steps

- Add debouncing so translation only fires after a short pause in speech, reducing redundant API calls.
- Support selecting the spoken (source) language, not just the target language.
- Add error/loading states around the translation request.
- Wire in the existing `Header.jsx` or remove it if it's no longer needed.
