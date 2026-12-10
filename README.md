# Starter

A template for running a small business online. Clone it, open it in Claude, and say what you want built.

- **Site:** Next.js, shadcn/ui on Base UI, Tailwind
- **Database and file storage:** Convex
- **Blocks:** tested examples Claude installs when you ask: a lead form, Google sign-in with an admin page, "new lead" emails
- **Hosting:** Vercel. Every change you approve goes live by itself
- **Built in:** design skills (Hallmark, Taste Skill), setup, publishing and self-update skills for Claude

## Start

1. On GitHub press **Use this template** to make your own copy.
2. Open your copy in Claude (Claude Code, or a Claude project connected to the repo).
3. Say: **"Set this up for my business."** Claude walks you through the accounts (GitHub, Vercel, Convex) and your domain.
4. Say what you want: **"Build me a site for my watch shop."**

After that, just ask: "add a booking page", "change the colours", "publish it", "update everything".

## Deploy button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsullyo%2Fstarter&root-directory=apps%2Fweb)

The site works straight away; connect Convex afterwards with the setup skill.

## For developers

```bash
pnpm install
pnpm dev
```

`pnpm check` runs format, lint, typecheck and build. How the repo is laid out and its rules are in [AGENTS.md](AGENTS.md).
