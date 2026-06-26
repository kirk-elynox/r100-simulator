# r100-simulator

A Next.js 14 app that simulates three UI "chromes" — ChatGPT, Google Slides, and Google Docs — across multiple scripted workflows. Used to render and step through pre-authored scenes for demonstration or training purposes.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Radix UI** (Select, Tabs, Tooltip)
- **Lucide React** (icons)
- **marked** (markdown rendering in doc blocks)

## Getting started

```bash
npm install
npm run dev
```

Runs at `http://localhost:3000`. The root redirects to `/simulator/chatgpt/wf1` by default.

## URL structure

```
/simulator/[chrome]/[wf]
```

- `[chrome]` — `chatgpt` | `slides` | `google-docs`
- `[wf]` — `wf0` through `wf5`

Example: `/simulator/google-docs/wf3`

## Project structure

```
app/
  page.tsx                        # Redirects to default simulator route
  layout.tsx                      # Root layout
  simulator/[chrome]/[wf]/
    page.tsx                      # Dynamic route — resolves chrome + workflow

components/
  simulator/
    SimulatorPage.tsx             # Top-level shell (chrome switcher, scene nav)
    ControlsBar.tsx               # Scene step controls
    chatgpt/                      # ChatGPT chrome components
      ChatGPTRoot.tsx
      ChatScene.tsx
      GptEditorScene.tsx
      Sidebar.tsx
      InputBar.tsx
      ActionBar.tsx
    google-docs/                  # Google Docs chrome components
      GoogleDocsRoot.tsx
      DocScene.tsx
    slides/                       # Slides chrome components
      SlidesRoot.tsx
      TitleSlide.tsx
      PersonaSlide.tsx
      BrandedGraphicSlide.tsx
      MarkerGuideSlide.tsx
      ClosingSlide.tsx
      ConceptOverlaySlide.tsx
      icons.tsx
  ui/
    button.tsx                    # shadcn-style Button
    select.tsx                    # shadcn-style Select

lib/
  types.ts                        # All scene + chrome type definitions
  utils.ts                        # Shared utilities (cn, etc.)

public/
  data/
    wf0/ – wf5/                   # Per-workflow JSON scene files
      chatgpt-scenes.json
      google-docs-scenes.json
      slides-scenes.json
      split-scenes.json           # (wf3 only)

styles/
  design-tokens.css               # CSS custom properties
  chatgpt.css
  google-docs.css
  slides.css
```

## Scene data

Each workflow folder under `public/data/` contains JSON files that define arrays of scenes. The scene shape is determined by the `layout` field and typed in `lib/types.ts`.

Scene types by chrome:

- **ChatGPT** — `chat`, `gpt-editor`, `gpt-editor-split`
- **Slides** — `title`, `persona`, `branded-graphic`, `marker-guide`, `closing`, `concept-overlay`
- **Google Docs** — `doc` (with typed block arrays)

wf4 and wf5 include a `_build-chatgpt-scenes.cjs` script for generating the ChatGPT scene JSON programmatically.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
