# Math Time - Save the Rainbows!

A fun multiplication practice game for kids built with React and TypeScript. Answer math problems to earn coins, unlock new tables, and collect rewards.

## How to Play

- Pick a multiplication table (2-12) and answer 12 questions per quiz
- You get 3 lives — wrong answers cost a life, and running out ends the quiz
- Answer quickly to earn more coins (faster = more coins)
- Build up streaks of correct answers for bonus multipliers
- Spend coins to unlock higher tables, pet companions, and themed skins
- Master all tables and take on **Rainbow Review** — a mixed challenge across every table you've completed

## Tech Stack

- **React 19** with TypeScript
- **Vite 6** for builds and dev server
- **vite-plugin-pwa** for offline support and installability
- CSS Modules for scoped component styling
- localStorage for persistent game state

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173/math-time/](http://localhost:5173/math-time/) in your browser.

### Build

```bash
npm run build
npm run preview
```

## Deployment

This project deploys automatically to GitHub Pages via GitHub Actions on every push to `main`.

Live at: [https://dccarroll.github.io/math-time/](https://dccarroll.github.io/math-time/)

## License

MIT
