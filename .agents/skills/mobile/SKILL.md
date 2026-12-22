---
name: mobile
description: Everything about the phone app in apps/mobile (Expo, iPhone and Android) - building screens, running it in the simulator or on a real phone, connecting it to the database, sign-in, sending it to TestFlight, and App Store review. Use when the owner mentions the app, iPhone, iOS, Android, the simulator, TestFlight, the App Store, notifications, or wants to add a phone app later.
---

# Phone app

Expo with expo-router, in `apps/mobile`. It shares the Convex database with the website and nothing else.

```
src/app/                routes only. Each file is one line that shows a screen, or a _layout.tsx
  _layout.tsx           providers and the root stack. Sheets and full-screen pages are added here
  (tabs)/_layout.tsx    the tab bar. Each tab folder has its own stack for the header
src/screens/            the screens. One that grows becomes a folder, with its private parts beside it
src/components/ui/      shared: Text, Button, TextField, ListRow, ListGroup, Icon, Screen, FormScreen, EmptyState, Skeleton
src/data/               the Convex connection (backendReady is false until there is a URL) and data hooks
src/theme/              tokens.ts (colours, spacing, type, corners), navigation.ts (header style)
app.json                name, app id, version, icon, permissions
eas.json                cloud build profiles
```

Expo's own skills are installed: `expo-project-structure`, `expo-router`, `expo-native-ui`, `expo-ui`, `expo-animation`, `expo-data-fetching`, `expo-upgrade`, `eas-app-stores`. Read the one that fits before building something new. This file wins where they differ:

- A development build, never Expo Go.
- Styles from Unistyles and the theme, not inline styles or Expo's colour list.
- Tabs come from `expo-router/native-tabs`. Some of their examples still use the older `unstable-native-tabs` path.
- Data comes from Convex hooks, not React Query or a second cache.
- Never send feedback or reports to Expo unless the owner says yes.

## Build screens

- A new screen: `src/screens/<name>.tsx` with a named export, and a route file that says `export { NameScreen as default } from "@/screens/<name>";`. Never put components, types or helpers in `src/app`: every file there becomes a page.
- Use `src/components/ui` before writing new ones. Something used by one screen stays beside that screen; move it to `ui` when a second screen needs it. Split a file when it does two jobs, and well before 500 lines.
- Colours, spacing and type come from the theme: `StyleSheet.create((theme) => ...)` from `react-native-unistyles`, at the bottom of the file, never `StyleSheet` from `react-native`. Never hard-code a colour. Variants: `const variantStyles = styles.useVariants({ tone })`, then read from `variantStyles`. Calling `styles.useVariants(...)` without using the result does nothing, and older examples do that. Keep the brand the same as `packages/ui/src/styles/globals.css`.
- Every screen works in light and dark, on a small iPhone, with large text, and with the keyboard open. If the brand is light only, set `userInterfaceStyle` to `light` in `app.json`, and in `src/theme/unistyles.ts` replace `adaptiveThemes: true` with `initialTheme: "light"`. Do both, or the phone's dark mode mixes the two.
- Install packages with `pnpm exec expo install <name>` inside `apps/mobile`, so the version fits the Expo SDK. A package with native code needs a new build, not only a reload.

## Make it feel native

Use what the phone already has before drawing your own.

| Need | Use |
| --- | --- |
| Tabs | `NativeTabs`, two to five of them, always the same ones. Search goes last with `role="search"` |
| Header | The stack's own, with a large title on each tab's first screen (`tabStackOptions`). Buttons: `Stack.Toolbar`. Search: `Stack.SearchBar` |
| A short task or a choice | A route with `presentation: "formSheet"`, `sheetGrabberVisible` and `sheetAllowedDetents`. Not a hand-made popup |
| Long-press menu | `Link.Menu` and `Link.Preview` |
| Yes or no, delete | `Alert.alert` with a `destructive` button |
| Switch, date, slider, menu | `@expo/ui` |
| Icons | SF Symbols on iPhone and Material on Android, through `Icon` |
| Forms | `FormScreen`, so the keyboard never covers a field. Set `keyboardType`, `textContentType`, `autoComplete` and `returnKeyType` |
| Photos | `expo-image`, with a placeholder |

- The scroll view is the first thing in a screen, with `contentInsetAdjustmentBehavior="automatic"` (`Screen` does this). Otherwise the large title and the see-through bars break.
- Touch areas are at least 44 points. Icon-only buttons have an `accessibilityLabel`.
- Haptics are rare: a finished action, not every tap. `Button` has a `haptic` prop, off by default.
- Animations are short, run in Reanimated, and respect Reduce Motion.
- Do not import from `@react-navigation/*`. expo-router has its own copy.

## Data

- `useQuery(api.<file>.<function>)` with `api` from `@workspace/backend/api`. Check `backendReady` first. Never crash without a database.
- Every screen with data has four states: loading (`undefined`: a `Skeleton` in the shape of the content), error, empty (`EmptyState`, with the first thing to do), and content.
- Pass `"skip"` when the input is not ready. Work values out while rendering; do not copy query results into state with an effect.
- Long lists: `usePaginatedQuery` with `FlatList`, not a `map` inside a scroll view.
- The app must work when it comes back from the background. Anything live that is not a Convex query (a stream, an upload, a socket) needs to reconnect on `AppState` "active", straight away and not on a long timer.
- Long work shows what it is doing. A failed request keeps what the person typed and offers "Try again".

## Keep it fast

- The React Compiler is on: do not add `useMemo` or `useCallback` for speed. The exception is a function whose identity another library watches.
- Judge speed in a release build on a real phone. Development builds are always slower.
- To see what makes the app big: `EXPO_ATLAS=true pnpm exec expo export --platform ios`, then `pnpm dlx expo-atlas .expo/atlas.jsonl`. That file contains the source code; do not share it.
- Before adding a package, check whether Expo already has it. Import only what you use.
- Resize images on the server or before upload. Do not load full-size photos into a list.
- One version of React and React Native: `pnpm why --filter mobile react-native`.

## Run it

- Simulator (Mac with Xcode): `pnpm mobile:ios` the first time and after any native change, `pnpm mobile` otherwise. Expo Go does not work: the app has native code of its own.
- Look at every changed screen yourself, in light and dark, before saying it is done.
- After changing `.env.local`, restart with `pnpm mobile --clear`.
- `ios/` and `android/` are generated and not in git. Change `app.json` or a config plugin, never those folders. If a native build acts strange, delete them and build again.
- No Mac: `pnpm dlx eas-cli build --profile testflight` builds in Expo's cloud, and TestFlight puts it on a real iPhone. Android needs Android Studio, or the same cloud build.

## Accounts and costs

Tell the owner before starting: an Apple Developer account costs $99 a year and is needed for TestFlight and the App Store. Google Play costs $25 once. Expo has a free plan with a limited number of cloud builds. Check the current prices.

## Send it to TestFlight

1. First time, in `apps/mobile`: `pnpm dlx eas-cli login` (the owner signs in), then `pnpm dlx eas-cli init`, which writes the project id to `app.json`. The owner signs in to Apple during the first build, so run that one without `--non-interactive`.
2. Put the live values in Expo's **production** environment: `pnpm dlx eas-cli env:create --environment production`. `EXPO_PUBLIC_CONVEX_URL` must be the production Convex URL. `.env.local` is for development and is never uploaded. Anything named `EXPO_PUBLIC_` can be read by anyone with the app: no secrets.
3. Ship the website and database first if the app needs something new from them.
4. Check `version` in `app.json`. Build numbers go up on their own; the version does not. If that version is already live or approved in App Store Connect, raise it or the upload is rejected.
5. Run `pnpm check`, then test the change in the simulator from a fresh install.
6. Uploading cannot be undone, so get the owner's yes. Then:

   ```bash
   pnpm dlx eas-cli build --platform ios --profile testflight --auto-submit --non-interactive --no-wait
   ```

7. Wait until it prints the build and submission links. After that the computer can be turned off. Tell the owner to test it on a real phone: the simulator does not show notifications, camera, speed or payments as they really are.

TestFlight is not the App Store. Sending a version to App Review is a separate step in App Store Connect and needs its own yes.

## Sign-in

Use the same sign-in service and the same accounts as the website. The `blocks` skill has a tested phone version with Clerk (`sign-in-clerk.md`): email code, Apple, Google, staying signed in, and delete account. With any other service, the phone side needs:

- Tokens stored with `expo-secure-store`.
- The app id and the return address (the `scheme` in `app.json`) registered with the sign-in service, in development and in production.
- Sign in with Apple beside Google or another social sign-in.
- Delete account, inside the app. Apple rejects apps without it.
- When the connection drops but the person is still signed in, reconnect. Do not show the sign-in screen.
- A way for App Review to get in: a demo account in the review notes.

## Before App Review

These are the App Review rules that small apps fail most, as they were in December 2026. They change: read https://developer.apple.com/app-store/review/guidelines/ again before the first submission. The numbers are Apple's. Google Play has its own list at https://play.google.com/about/developer-content-policy/.

| Apple's rule | What it means here |
| --- | --- |
| 2.1 Complete | Real icon and splash, no placeholder screens, no "coming soon", every link works. Remove the Database row in Settings. Give App Review a demo account that works |
| 4.2 More than a website | The app does something useful on a phone. Pages of the site inside an app get rejected |
| 4.2.6, 4.3 Templates and copies | The business submits its own app from its own Apple account. Not the same app many times with other names |
| 3.1.1 Paying | Digital things and subscriptions use Apple's in-app purchase, with "Restore purchases". Real goods and services (3.1.3(e)) use another way to pay, such as Stripe. Rules for links to outside payment differ by country: check |
| 4.8 Signing in | With Google or another social sign-in, also offer one that respects privacy, such as Sign in with Apple |
| 5.1.1 Accounts | No forced sign-in for things that do not need an account. Delete account inside the app, for real and not "deactivate". Tell subscribers that billing goes on with Apple until they cancel |
| 5.1.1, 5.1.2 Privacy | Privacy policy linked in the app and in App Store Connect. Say so and ask before sending personal data to others, AI services included |
| 1.2 What people post | If people see each other's posts: a filter, report, block, and a way to contact you |
| 1.5 Support | A support page with a real way to reach the owner |

- Permission messages in `app.json` say what the permission is for, in plain words. Ask at the moment it is needed, not at launch.
- Do not add the "Allow tracking" prompt unless ads really need it.
- The App Privacy answers in App Store Connect match what the app and its packages collect. Also needed there: the age rating questions, and trader status to sell in the EU.
- Screenshots: a 6.1-inch and a large (6.9-inch) iPhone set, 1 to 10 each, taken from the real app. iPad only if `supportsTablet` is on. Check the current sizes at https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/.
- Test the production build from a fresh install: open, sign in, main action, buy if there is something to buy, delete account.

## Add later, when needed

| Need | Use |
| --- | --- |
| Fixes without a new App Store version | `expo-updates` with `eas update:configure` (screens and code only, not native packages) |
| Notifications | `expo-notifications`, an Apple push key in EAS, and a real phone to test |
| Subscriptions | Superwall or RevenueCat |
| iPad | `supportsTablet: true`, then check every screen on an iPad and make iPad screenshots |

## Add the app back

If it was removed at the start, it is still in the git history:

```bash
git checkout "$(git rev-list -n 1 HEAD -- apps/mobile)^" -- apps/mobile
npx skills@latest add expo/skills --skill expo-project-structure expo-router expo-native-ui expo-ui expo-animation expo-data-fetching expo-upgrade eas-app-stores --agent claude-code codex -y
node scripts/start.mjs --name "<name>" --about "<sentence>" --mobile yes
```

If the history does not have it, copy `apps/mobile` from the template repo. Its packages will be as old as that copy: follow the phone app step in `update-stack`.
