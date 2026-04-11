# Math Time

Multiplication practice game for kids. React 19 + TypeScript + Vite SPA deployed to GitHub Pages.

## Commands

- `npm run dev` — start dev server
- `npm run build` — typecheck + production build
- `npm run preview` — preview production build

## Conventions

- TypeScript strict mode with `noUnusedLocals` and `noUnusedParameters`
- React 19 — `useRef<T>(undefined)` not `useRef<T>()`
- CSS Modules for component styling (`.module.css`)
- State managed via useReducer + React Context (src/state/)
- No backend — all state in localStorage
