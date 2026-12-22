# Starter

A template for running a small business online. Clone it, open it in Claude, and say what you want built.

- **Site:** Next.js, shadcn/ui on Base UI, Tailwind
- **Database and file storage:** Convex
- **Phone app (optional):** iPhone and Android with Expo, sharing the same database. Claude removes it if you only want a website
- **Blocks:** tested examples Claude installs when you ask: a lead form, sign-in (built in, or Clerk for website and app) with an admin page, "new lead" emails
- **Hosting:** Vercel. Every change you approve goes live by itself
- **Built in:** design skills (Hallmark, Taste Skill), Expo's own app skills, and setup, publishing and self-update skills. They work in Claude and in Codex

## Start

1. On GitHub press **Use this template** to make your own copy.
2. Open your copy in Claude (Claude Code, or a Claude project connected to the repo).
3. Say: **"start"**. Claude asks for the name, what it does, and whether you want a website, a phone app or both, then shows it running.
4. Say what you want: **"Build me a site for my watch shop."**
5. When you want it online, say **"put it online"**. Claude walks you through the accounts (GitHub, Vercel, Convex) and your domain.

After that, just ask: "add a booking page", "change the colours", "publish it", "send the app to TestFlight", "update everything".

## Deploy button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsullyo%2Fstarter&root-directory=apps%2Fweb)

The site works straight away; connect Convex afterwards with the setup skill.

## For developers

```bash
pnpm install
node scripts/start.mjs --name "Golden Hour" --about "Vintage watches, restored." --mobile yes
pnpm dev
pnpm mobile:ios
```

`--mobile no` removes the phone app. It needs a Mac with Xcode for the simulator.

`pnpm check` runs format, lint, typecheck and build. How the repo is laid out and its rules are in [AGENTS.md](AGENTS.md).
