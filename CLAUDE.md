# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build (output: dist/)
npm run preview   # preview production build locally
npm run lint      # run ESLint
```

## Architecture

Single-page marketing/landing site for LuậtViệt AI, a Vietnamese legal research assistant. There is no routing — `App.jsx` renders all section components in order as one long scrollable page.

**State in App.tsx** — two persisted values managed via `useLocalStorage<T>` (generic hook in `src/hooks/useLocalStorage.ts`):
- `lv-theme` (`'light'` | `'dark'`) — toggled by the moon/sun button in Header; applied as `data-theme="dark"` on `<html>`
- `lv-fs` (`0.9` | `1` | `1.15`) — font scale multiplier; applied as `--fs-scale` CSS variable on `<html>`

`SearchModal` open/close state lives in App.tsx; `Ctrl+K` / `Cmd+K` toggles it globally.

**CSS architecture** — all styles are in `src/index.css` as a single global stylesheet using CSS custom properties. No CSS modules, no Tailwind, no styled-components. The `--fs-scale` variable is multiplied into every `font-size` declaration via `calc()`. Dark-mode overrides are under the `[data-theme="dark"]` selector block at the top of the file.

**Components** (`src/components/`) — all `.tsx`, pure/presentational. Only `Header` and `SearchModal` receive props (interfaces defined inline in each file). All other section components take no props. Sections rendered in order: Hero → AICapabilities → HowItWorks → News → LegalDomains → Tools → CaseLaw → FAQ → UpcomingLaws → Pricing → Newsletter → Footer.

**No tests, no backend, no router.**
