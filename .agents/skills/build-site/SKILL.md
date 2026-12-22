---
name: build-site
description: Turn this starter into a real business site or app - a brochure site, a shop, a booking page, a dashboard. Use when the owner says "build me a site for…", "make a store for my watches", "add a page", "add a feature", or describes a business and wants it online.
---

# Build the site

For the phone app, use the `mobile` skill instead.

## 1. Brief first

Ask only what you cannot guess, in one message: what the business sells, who buys it, the one thing a visitor should do (buy, book, call, sign up), and what they already have (logo, photos, copy, colours, a site they like). If they have nothing, propose a direction and move on.

## 2. Design with the design skills

Never design from memory. Pick one and follow it fully:

- `design-taste-frontend` for company, product, shop and landing pages. It is the default.
- `hallmark` when the owner names it, or for a brand-new page that needs a stronger point of view.

Both end with a check in a real browser. Do that check. A page is not done until you have looked at it on a phone width and a desktop width.

## 3. Build with what is here

- Most business sites exist to bring in leads. Check the `blocks` skill before building a contact form, sign-in, an admin page or email from scratch.

- Pages go in `apps/web/app/`. Site name, description and URL live in `apps/web/lib/site.ts`.
- UI comes from shadcn/ui on Base UI. Add a component with `pnpm dlx shadcn@latest add <name> -c apps/web`; it lands in `packages/ui/src/components` and is imported as `@workspace/ui/components/<name>`. Check the registry (shadcn MCP) before writing a component by hand.
- Colours, radius and fonts are tokens in `packages/ui/src/styles/globals.css`. Change the brand there, not page by page.
- Data and uploads go in Convex: `packages/backend/convex/`. The lead-capture block shows the pattern. Read `packages/backend/AGENTS.md` before writing Convex code.
- Add each new page to `apps/web/app/sitemap.ts`.

## 4. When the business needs more

Add these only when a feature really needs them, and tell the owner what account it means:

| Need | Use |
| --- | --- |
| A contact, quote or demo form that saves leads | `blocks`: lead capture |
| Sign-in, an owner-only admin area with a leads page | `blocks`: sign-in (Convex Auth, or Clerk when customers get accounts or there is a phone app) |
| Taking payments | Stripe (Checkout or Payment Links first; a full cart only if needed) |
| "New lead" emails, auto-replies | `blocks`: email alerts (Resend) |
| Booking a call | a Cal.com or Calendly embed |
| Visitor stats | Vercel Web Analytics |
| Product photos, uploads | Convex file storage |

Anything that reads private data or changes data needs a signed-in check on the Convex function. A page being hidden is not protection.

## 5. Ship

Follow the `ship` skill. Give the owner the preview link, then the live link.
