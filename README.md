# PrepMate

PrepMate is a small, beginner-friendly single-page app for practicing technical interview questions. It provides short, role-focused question sets, simple keyword-based scoring, and a clear results screen so learners can iterate quickly.

## Built with

- React
- Vite
- Tailwind CSS (styling)
- lucide-react (icons)

## Project structure (important files)

- `src/` — application source
  - `src/pages/` — `Home`, `RoleSelect`, `Interview`, `Results`
  - `src/components/` — reusable UI pieces (Navbar, QuestionCard, etc.)
  - `src/context/InterviewContext.jsx` — app state and interview logic
  - `src/utils/evaluator.js` — simple keyword scoring logic
  - `src/data/questions.json` — question bank
- `index.html`, `vite.config.js`, `package.json`

## Getting started (local)

Prerequisites: Node.js 18+ and npm.

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173/ (the app uses HashRouter, so routes appear as `/#/...`).

Build for production:

```bash
npm run build
npm run preview
```

## Routing notes

This app uses client-side hash routing (`HashRouter`) so it works reliably on static hosts and file servers without additional server configuration. That means URLs include a `#` (for example `/#/roles`) and refreshing or deep-linking will not cause 404s.

If you control the hosting environment and prefer clean URLs, you can switch to `BrowserRouter` in `src/App.jsx` and configure your host to serve `index.html` for all unknown routes (history fallback).

## Development tips

- The interview state is kept in `InterviewContext.jsx` and is intentionally in-memory (no automatic persistence) to keep sessions fresh between runs.
- To change the question set, edit `src/data/questions.json`.
- If a component or route doesn't render, confirm you restarted the dev server after code changes.

## Deployment

PrepMate is optimized for static hosting (Netlify, GitHub Pages, Vercel, etc.). Use the build output in `dist/` and deploy those static files. No server-side rendering or API is required.

## Contributing

Contributions and issues are welcome. Keep changes small and focused; this project is intended as a learning example.

## License

MIT
