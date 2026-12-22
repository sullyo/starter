---
name: update-stack
description: Audit this repo and bring it up to date - packages, shadcn components, the design skills, Next.js and Convex changes, security advisories, CI. Use when asked to "update everything", "audit the repo", "is this up to date?", on a monthly schedule, or when a Dependabot pull request needs a second look.
---

# Update the stack

Work on a branch. One pull request, shipped with the `ship` skill. Small safe steps: after each group below, run `pnpm check`. If a step breaks the build and the fix is not obvious, revert that step, note it in the pull request, and carry on.

## 1. See where things stand

- `pnpm outdated -r`
- `pnpm audit --prod`
- `pnpm checkup`
- Open Dependabot pull requests: `gh pr list --author app/dependabot`

## 2. Packages

1. Minor and patch updates: `pnpm update -r '!mobile'`, then `pnpm check`. The phone app has its own step below.
2. Majors, one at a time: `pnpm update -r --latest <package>`. Before each, read its upgrade notes. For Next.js and Convex, read the docs shipped in `node_modules/next/dist/docs/` and `node_modules/convex/docs/` after installing; they match the new version. Use the official codemod when there is one (`pnpm dlx @next/codemod@latest upgrade`).
3. `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440`: pnpm refuses versions published in the last 24 hours, here and in CI. Leave it on. If an install fails on it, re-resolve to the previous version instead of lowering it.
4. Keep `react` and `react-dom` on the same version as each other. The site and the phone app may differ: the app must use the exact React version its Expo SDK asks for. Dependabot leaves React and the Expo packages alone for this reason, so update React for the site here. Keep `typescript` on the newest version Next.js supports.
5. pnpm itself: update `packageManager` in `package.json`, and the Node version in `.github/workflows/ci.yml` to the current LTS.

6. The phone app, if `apps/mobile` exists: never update its packages to "latest". Expo picks the versions that work together. In `apps/mobile`, run `pnpm exec expo install --check` and take what it asks for, then `pnpm dlx expo-doctor`. If it wants a version published in the last 24 hours, keep the previous patch and say so. For a new Expo SDK: `pnpm add expo@^<sdk>`, `pnpm exec expo install --fix`, read that SDK's release notes, then build it in the simulator and open every screen. Native packages changed, so the next TestFlight needs a full build.

## 3. shadcn/ui components

For each file in `packages/ui/src/components`, `pnpm dlx shadcn@latest add <name> --diff -c apps/web` shows what changed upstream. Take the updates for components nobody customised here. For customised ones, merge by hand and keep the local changes.

## 4. Skills from others

`npx skills update -p -y` refreshes the skills listed in `skills-lock.json`: `hallmark`, `design-taste-frontend`, and Expo's own when there is a phone app. Then run `node scripts/link-skills.mjs`. Skim what changed before committing: skills run with full agent permissions.

## 5. Health check

- Remove packages nothing imports.
- `.env.example` lists every variable the code reads, and nothing else.
- `AGENTS.md`, the README and the skills in `.agents/skills/` still describe the repo as it is. Fix what drifted.
- Close Dependabot pull requests this update covers.

## 6. Report

In the pull request and to the owner, in plain words: what was updated, what was skipped and why, and anything they need to decide.
