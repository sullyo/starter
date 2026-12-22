# Block: sign-in with Clerk

Clerk runs the sign-in screens, the emails and the accounts; Convex checks who is asking. One account works on the website and in the phone app. It is a separate service with a free plan: check the current limits at https://clerk.com/pricing and tell the owner before starting.

Choose this when there is a phone app, when customers get accounts, or when the owner wants email codes, Apple and Google without extra work. For one owner looking at their leads on a website, `sign-in.md` needs no extra service. Never install both.

The code in `clerk/` was tested with `@clerk/nextjs` 7.15 and `@clerk/expo` 4.18. On a newer major version, check the installed `.d.ts` files and https://clerk.com/docs first.

## 1. The Clerk account

The owner signs in at https://dashboard.clerk.com and creates an application. Then, one step at a time:

1. Turn on email code, Google and Apple under "User & authentication".
2. Open https://dashboard.clerk.com/apps/setup/convex, activate the Convex integration, and copy the Frontend API URL.
3. Phone app only: turn on the Native API and register the app id at https://dashboard.clerk.com/~/native-applications.

## 2. Convex

1. In `packages/backend`: `pnpm exec convex env set CLERK_JWT_ISSUER_DOMAIN <Frontend API URL>`. For an admin area also set `ADMIN_EMAILS` (comma separated). Do this first: Convex refuses to deploy `auth.config.ts` while the variable is missing.
2. Copy `clerk/backend/auth.config.ts` and `clerk/backend/account.ts` to `packages/backend/convex/`.
3. Every function that reads or changes private data starts with `await requireUser(ctx)` or `await requireOwner(ctx)`. Store `user.tokenIdentifier` as the owner of a row, never an id sent by the browser or the phone.

`requireOwner` needs the email in the token. If it refuses an email that is on the list, check that the Clerk token for Convex includes `email` and `email_verified`.

## 3. Website

1. Add the package: `pnpm --filter web add @clerk/nextjs`.
2. Copy `clerk/web/convex-provider.tsx` over `components/convex-provider.tsx`, `clerk/web/proxy.ts` to `apps/web/proxy.ts`, and `clerk/web/sign-in-page.tsx` to `app/sign-in/[[...sign-in]]/page.tsx`.
3. `apps/web/.env.local`: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`. Add the names to `.env.example` and to `env` in `turbo.json`.
4. List the private pages in `proxy.ts`. That only hides the page: the check inside each Convex function is what protects the data.
5. Use `useConvexAuth()` or `<Authenticated>` from `convex/react` to decide what to show, not Clerk's own hooks. Clerk can be ready before Convex is.

With no keys the site still builds and opens, and `/sign-in` says sign-in is not connected.

## 4. Phone app

1. Install, inside `apps/mobile`: `pnpm exec expo install @clerk/expo expo-secure-store expo-web-browser expo-auth-session expo-crypto expo-apple-authentication`. If pnpm stops on build scripts it does not know, set `browser-tabs-lock: false` and `core-js: false` under `allowBuilds` in `pnpm-workspace.yaml`; neither is needed.
2. Add `"@clerk/expo"`, `"expo-secure-store"` and `"expo-apple-authentication"` to `plugins` in `app.json`.
3. Copy from `clerk/mobile/`:
   - `convex-provider.tsx` and `session.ts` to `src/data/`
   - `sign-in.tsx` to `src/screens/sign-in/index.tsx`, and `use-sign-in-methods.ts` beside it
   - `account-section.tsx` to `src/screens/`, shown in Settings
   - `navigator.tsx` to `src/components/`, replacing the `<Stack>` in `src/app/_layout.tsx`
4. Create `src/app/sign-in.tsx`: `export { SignInScreen as default } from "@/screens/sign-in";`
5. `apps/mobile/.env.local`: `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`, the same key as the website.
6. `AccountSection` needs `deleteData`: write a Convex mutation that calls `requireUser` and deletes everything that person owns. Apple requires it.
7. Build again with `pnpm mobile:ios`: these packages have native code.

`session.ts` keeps people signed in when the connection drops or the app comes back from the background. Keep it.

If most of the app is useful without an account, do not put the sign-in screen first. Leave `(tabs)` open and ask at the moment an account is needed. Apple rejects apps that force sign-in without a reason.

## 5. Going live

1. Create the production instance in Clerk (it needs the domain and a few DNS records), and turn on Convex, Apple, Google and the Native API there as well. Production Google and Apple need the owner's own credentials.
2. `convex env set CLERK_JWT_ISSUER_DOMAIN <production URL> --prod`, and `ADMIN_EMAILS` too. Do this before merging, or the live deploy fails.
3. The live keys go in Vercel (Production) and in Expo's production environment.

## 6. Check

- Website and phone: sign in with an email code and with Google, close, open again, still signed in, sign out.
- Phone: turn on airplane mode, open the app, turn it off again. It must not show the sign-in screen.
- Call a private Convex function signed out: it must refuse. An email that is not in `ADMIN_EMAILS` must not see the admin area.
- Delete the account on the phone, and confirm the rows are gone.
