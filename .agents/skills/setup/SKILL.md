---
name: setup
description: Get a started project online - create the GitHub repo, connect Convex (database and file storage), connect Vercel (hosting), add a custom domain. Use after the `start` skill, when `pnpm checkup` shows "todo" lines, or when the owner says "get this online", "put it online", "connect my domain".
---

# Setup

The owner is not a developer. Do every step yourself. Only stop for things that need their hands: signing in to an account in the browser, paying for something, or approving a choice. Say what you need in one plain sentence, with the exact link or button.

Run `pnpm checkup` first. It lists what is done and what is left. Skip finished steps. Run it again at the end; every line should say `ok` (the phone app lines for Xcode and Expo can wait until the app is worked on or sent to TestFlight).

## 1. Name the project

If checkup says `todo  Project named`, run the `start` skill first.

## 2. GitHub

If `git remote get-url origin` is empty, create a private repo and push: `gh repo create <name> --private --source . --push`. If `gh` is not signed in, ask the owner to run `gh auth login`.

Then protect `main` so nothing broken ships: require the `check` status from `.github/workflows/ci.yml` before merging.

## 3. Convex (database, file storage, server functions)

The easy path is through Vercel, so do step 4 first and add Convex from the Vercel Marketplace there: one account, one bill, and Vercel gets `CONVEX_DEPLOY_KEY` set for you. Read Convex's current guide before you start (`node_modules/convex/docs/`, or search the Convex docs for "Vercel Marketplace"), because this flow changes.

For local work, in `packages/backend` run `pnpm exec convex dev --once`. The owner signs in once in the browser. It writes `packages/backend/.env.local`. Copy its `CONVEX_URL` value into `apps/web/.env.local` as `NEXT_PUBLIC_CONVEX_URL` (see `.env.example`). If there is a phone app, put the same value in `apps/mobile/.env.local` as `EXPO_PUBLIC_CONVEX_URL`.

Without the Marketplace: in the Convex dashboard, Project Settings, make a Production deploy key and add it in Vercel as `CONVEX_DEPLOY_KEY` for the **Production** environment only. Make a Preview deploy key and add it for the **Preview** environment. Never put the production key on Preview: preview builds would then change the live database.

## 4. Vercel (hosting)

Use the Vercel MCP tools if they are connected, otherwise the CLI (`pnpm dlx vercel`).

- Create or link a project from the GitHub repo. **Root Directory: `apps/web`.** Framework: Next.js. `apps/web/vercel.json` already sets the install and build commands.
- Set `NEXT_PUBLIC_SITE_URL` to the live address (the `.vercel.app` one until there is a domain).
- Every push to `main` now deploys to production, and every pull request gets its own preview link. The build runs `scripts/vercel-build.mjs`, which deploys Convex first when `CONVEX_DEPLOY_KEY` is set.

## 5. Domain

Ask if they own a domain.

- They do: add it to the Vercel project, then give them the exact DNS records Vercel shows, and where to paste them at their registrar. Check it verifies.
- They do not: search and price names with the Vercel domain tools and let them choose. Buying costs money: confirm the name and price with them before buying, or let them press the buy button.

Then update `NEXT_PUBLIC_SITE_URL` to the domain and redeploy.

## 6. Finish

Run `pnpm check`, then `pnpm checkup`. Open the live site and confirm it loads. Tell the owner the live link and what they can ask for next.
