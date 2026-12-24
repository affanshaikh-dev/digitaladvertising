<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Architecture & Vibe Coding Toolkit (No-MCP)

This repository uses a **zero-MCP** workflow built on standalone CLIs, local npm devDependencies, and native agent skills. Do **not** configure or start MCP servers.

### Stack

- **Framework**: Next.js 16 (App Router, `src/proxy.ts`, Webpack production build via `next build --webpack`)
- **UI**: React 19, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend / Auth**: Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- **Language**: TypeScript (`strict: true`, `@/*` -> `./src/*`)

### Everyday Commands

- `npm run dev` — Start local Next.js dev server
- `npm run build` — Production Webpack build (`next build --webpack`)
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint (`eslint.config.mjs` with `eslint-config-next` + `eslint-config-prettier`)
- `npm run format` / `npm run format:check` — Prettier formatting
- `npm run knip` — Detect unused files, exports, and dependencies
- `npm run test:e2e` — Run Playwright end-to-end tests (`tests/`)
- `npm run check` — Run `typecheck`, `lint`, `format:check`, and `knip` sequentially
- `npm run repomix` — Generate compressed repository context (`repomix-output.xml`) using `repomix.config.json`
- `npm run docs -- search "<query>"` (or `npx ctx7 docs <libraryId> "<topic>"`) — Query up-to-date docs via Context7 CLI (`ctx7`) without MCP
- `graphify update .` / `graphify query "<question>" --budget 1500` — Build/query the local code knowledge graph (`graphify-out/`)

### Agent Workflow Rules

1. **Docs first**: Check `node_modules/next/dist/docs/` for Next.js 16 APIs, or use `npx ctx7 search` / `npx ctx7 docs` for library docs.
2. **Codebase navigation**: If `graphify-out/graph.json` exists, query it first with `graphify query "<question>" --budget 1500` before reading many files.
3. **Context packing**: Use `npm run repomix` (configured with `compress: true` and strict `include`/`ignore` rules) instead of dumping raw files.
4. **No background daemons**: Do not leave `graphify --watch`, Playwright HTML report servers, or MCP servers running in the background.
