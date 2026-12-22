# Starter

A template for running a small business online: a website (and whatever app the business needs behind it), an optional iPhone and Android app, a database with file storage, and hosting that deploys itself. The owner is usually not a developer. They say what they want; you build it, check it, and ship it.

## How to work with the owner

- Plain words. No jargon, no asking them to run commands or edit files. Do it yourself.
- Stop only for what needs their hands: signing in to an account, paying, or a real choice about their business.
- When you finish, give them a link to look at, and say in one or two sentences what changed.
- Never print API keys, tokens or secrets. Never commit `.env*` files (only `.env.example`).

## Which skill to use

| The owner wants | Skill |
| --- | --- |
| "start", "ok start", or `pnpm checkup` says "Project named: todo" | `start` |
| Accounts, going online, a domain | `setup` |
| A new site, page or feature | `build-site` (which uses `design-taste-frontend` or `hallmark` for the design) |
| Anything in the phone app: a screen, running it, TestFlight, the App Store | `mobile` |
| A contact or lead form, sign-in (Convex Auth or Clerk), an admin panel, lead emails | `blocks` |
| To publish, or to undo a publish | `ship` |
| Everything brought up to date, or an audit | `update-stack` |

Skills live in `.agents/skills/`, where Codex and other agents read them. `.claude/skills/` holds links to the same folders for Claude. Edit only `.agents/skills/`; after adding one, run `node scripts/link-skills.mjs`. The `expo-*` and `eas-*` skills come from Expo: do not edit them, and where they differ from `mobile`, `mobile` wins. `pnpm checkup` shows what is set up and what is not; it runs at the start of every session.

## Layout

```
apps/web/            the site: Next.js App Router. Pages in app/, site name and URL in lib/site.ts
apps/mobile/         the phone app (optional): Expo. Routes in src/app/, screens in src/screens/, components in src/components/ui, colours in src/theme/tokens.ts
packages/ui/         shadcn/ui components on Base UI (@workspace/ui), design tokens in src/styles/globals.css
packages/backend/    Convex: schema, queries, mutations, file storage (@workspace/backend). Starts empty
packages/typescript-config/
scripts/             start.mjs, doctor.mjs, link-skills.mjs, session-start.mjs, vercel-build.mjs
.agents/skills/      the skills above. .claude/skills/ links here
.mcp.json            service connections for Claude; .codex/config.toml has the same ones for Codex
.github/             CI (format, lint, types, build) and weekly Dependabot
```

## Commands

- `pnpm dev`: the site at http://localhost:3000 and the Convex watcher together. `pnpm web` or `pnpm backend` for one of them.
- `pnpm mobile:ios`: build the phone app and open it in the simulator (first time takes minutes). `pnpm mobile` after that. There is no `mobile` in `pnpm dev`.
- `pnpm check`: format check, lint, typecheck, build. Must pass before anything ships.
- `pnpm format` (oxfmt) as the last step of any code change. `pnpm lint:fix` (oxlint) applies fixes.
- Add a UI component: `pnpm dlx shadcn@latest add <name> -c apps/web`. Import from `@workspace/ui/components/<name>`.

## Services

- **Vercel** hosts the site. Project root is `apps/web`. Pushes to `main` go to production; pull requests get preview links. Use the Vercel MCP (`.mcp.json`) or `pnpm dlx vercel` for deployments, logs, env vars and domains.
- **Convex** is the database, file storage and server functions. The Vercel build deploys it when `CONVEX_DEPLOY_KEY` is set (`scripts/vercel-build.mjs`). Use the Convex MCP to read tables and logs.
- The site still builds and renders with no Convex connected; anything that needs data shows a "not connected" state instead of crashing. Keep it that way.

## Code rules

- No comments in code. Names and structure explain it.
- Lowercase file names with dashes. No `utils`, `helpers` or `manager` files.
- Functions with more than one argument take an object.
- Server Components by default; `"use client"` only where there is state or an event handler.
- Use components from `@workspace/ui` before writing markup by hand. Style with the design tokens, never hard-coded colours.
- Convex: validators on every function, indexes instead of `.filter`, length limits on anything a visitor can type, and a signed-in check on every function that reads private data or changes data. Public functions are the exception, not the default; use `internalQuery` / `internalMutation` otherwise.
- The phone app cannot use `@workspace/ui` (it is for the browser). It has its own components in `apps/mobile/src/components/ui`, styled with Unistyles and the theme in `src/theme/tokens.ts`. Read the `mobile` skill before changing it.
- Every page works at phone width, has a title and description, and is in `app/sitemap.ts`.
- Do not add a service or a paid account without telling the owner what it is and what it costs.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
