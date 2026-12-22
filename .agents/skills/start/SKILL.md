---
name: start
description: Turn a fresh copy of this template into a named, running project - asks for the name and whether it is a website, a phone app or both, then shows it working. Use when the owner says "start", "ok start", "let's go", "set this up for my business", or when `pnpm checkup` says "todo  Project named".
---

# Start

The goal is something on screen in a few minutes, with no accounts yet. Do every step yourself.

## 1. Ask once

One message, three questions. Skip any the owner already answered.

1. What is it called?
2. What does it do, in one sentence?
3. Website, phone app, or both? If they are not sure, choose website. The app can be added later.

If they want a phone app, choose the app id yourself (`com.<name>.app`, or their domain backwards if they own one) and tell them. It is hard to change after the first App Store upload.

## 2. Set it up

```bash
node scripts/start.mjs --name "<name>" --about "<sentence>" --mobile yes
```

Use `--mobile no` for a website only: it removes `apps/mobile` so installs and builds stay fast. For a phone app only, still use `yes` and keep the website: the App Store requires a public privacy policy page and a support page. Add `--app-id <id>` to choose the id.

The script names the site, the app, the package and the README, then installs. Commit the result.

## 3. Show it

- Website: start `pnpm web` and open http://localhost:3000.
- Phone app: `pnpm mobile:ios` on a Mac with Xcode. Say first that the first build takes several minutes. Then send a screenshot. No Mac or no Xcode: see "Run it" in the `mobile` skill.

## 4. Next

Tell the owner it is running, and ask what to build first. Then use `build-site` or `mobile`. If people need to sign in, the `blocks` skill has two ways; choose with the owner when the first private screen is built, not now. Leave accounts, hosting and the domain (`setup` skill) until there is something worth putting online or a feature needs the database.
