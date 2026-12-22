---
name: ship
description: Get a change live safely - check it, open a pull request, wait for the checks and the preview, merge, confirm production. Use after any change to the site, or when the owner says "publish", "deploy", "put it live", "ship it", "is it live?", or "undo that / roll back".
---

# Ship

`main` is the live site. Vercel deploys every push to `main`, and gives every pull request a preview link.

1. `pnpm format`, then `pnpm check` (format, lint, types, build). Fix what fails; do not skip a check.
2. Commit on a branch named for the change, push, and open a pull request with `gh pr create`. Write the description for the owner: what changed, in plain words.
3. Wait for the `check` job and the Vercel preview. Open the preview and look at what you changed, at phone and desktop widths. Send the owner the preview link.
4. When the owner says yes (or they already told you to publish without asking), squash-merge the pull request.
5. Watch the production deployment finish (Vercel MCP or `pnpm dlx vercel ls`). Open the live page and confirm the change is there. Then tell the owner it is live, with the link.

This ships the website. The phone app goes out separately: see TestFlight in the `mobile` skill. Database changes reach both, and people keep old app versions for weeks, so never remove a function or field an installed app still uses.

## When something breaks

- Build failed: read the build log (Vercel MCP `get_deployment` and its events, or `pnpm dlx vercel inspect <url> --logs`), fix it, push again.
- Live site is broken: roll production back to the last good deployment first (Vercel "Instant Rollback"), then fix on a branch.
- Errors after launch: check Vercel runtime logs and the Convex dashboard logs.

## Database changes

Schema and function changes deploy with the site build. Before a change that removes or renames a field, make the field optional, ship, migrate the rows, then remove it. Never delete production data without the owner saying so in chat.
