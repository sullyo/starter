# Block: sign-in and the admin area

Is there a phone app, or do customers get accounts? Read `sign-in-clerk.md` first; it may fit better.

Sign-in uses Convex Auth (`@convex-dev/auth`), so there is no extra service or bill. Its API changes between versions: read the current setup guide for Next.js at https://labs.convex.dev/auth and the docs in `node_modules/@convex-dev/auth` after installing, and follow them over anything you remember.

## 1. Install and wire

1. Add `@convex-dev/auth` (and what its guide lists) to `packages/backend` and `apps/web`.
2. Follow the guide's Next.js steps: auth tables in `convex/schema.ts`, `convex/auth.ts`, `convex/http.ts`, `convex/auth.config.ts`, the server provider in `app/layout.tsx`, the client provider in `components/convex-provider.tsx`, and the route protection file (`proxy.ts` in this Next.js version; check `node_modules/next/dist/docs/`).
3. Keep the rule from AGENTS.md: the site must still build and render with no Convex connected.

## 2. Google

The owner has to click through Google's screens; you cannot do it for them. Give them one step at a time, with the exact values to paste:

1. https://console.cloud.google.com → new project → "OAuth consent screen" (External, their business name and email).
2. "Credentials" → "Create OAuth client ID" → Web application. The redirect URI is the Convex site URL plus the callback path from the Convex Auth guide. Add one for the dev deployment and one for production.
3. They paste the Client ID and Client Secret to you; set them as Convex environment variables on both deployments with `convex env set` (the names are in the guide). Never write them to a file in the repo, and never repeat them back in chat.

If they would rather not use Google, offer email-code sign-in. That needs the email-alerts block first, because codes are sent by email.

## 3. Who is the owner

Signing in must not be enough to see the admin area. Keep an allow-list:

- A Convex environment variable `ADMIN_EMAILS` (comma separated). Ask the owner which emails get access.
- One helper in `convex/` that returns the signed-in user and throws unless their email is on the list. Every admin query and mutation calls it first.

## 4. The admin area

- `apps/web/app/admin/`: a sign-in page, and a layout that sends signed-out or not-allowed visitors back to it. Mark it `robots: { index: false }` and leave it out of `sitemap.ts`.
- `admin/leads`: the leads table, newest first, with status tabs (new, contacted, won, lost), a way to change status, and a mailto reply link. Build it from `@workspace/ui` (`table`, `tabs`, `badge`, `dropdown-menu`, `empty`).
- This page needs the lead-capture block installed. In `convex/leads.ts`, add public `list` and `updateStatus` functions that call the owner helper. `recent` and `setStatus` stay internal for Claude and the dashboard.

## 5. Check and ship

Sign in with an allowed email and with one that is not allowed; the second must see nothing. Call the admin functions signed out (Convex MCP or `convex run`) and confirm they refuse. Then follow the `ship` skill, and remind the owner the production Google redirect URI must be in place before it works live.
