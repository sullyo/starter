---
name: blocks
description: Ready-made building blocks for a business site, as tested example code and step-by-step recipes - lead capture (contact or quote form that saves leads), sign-in with Google and an owner-only admin panel with a leads page, and "New lead" email alerts. Use when the owner asks for a contact form, a lead form, "get in touch", a quote or demo request, sign in, login, an admin panel, "where do I see my leads", or "email me when I get a lead" - and before building any of these from scratch.
---

# Blocks

The base repo ships with no features on purpose. A block is a feature that many businesses need, kept here as a working example so it is installed only when a site needs it, and shaped to that site.

| Block | What the owner gets | Read |
| --- | --- | --- |
| Lead capture | A form that saves leads to the database, spam-protected | `lead-capture.md` |
| Sign-in and admin | Google sign-in, an owner-only `/admin` with a leads page | `sign-in.md` |
| Email alerts | A "New lead" email to the owner, optional auto-reply | `email-alerts.md` |

Order matters: lead capture first; the other two build on it.

## Using a block

1. Read the block's file fully before writing code.
2. Copy its example code where it says, then adapt it: fields, wording and design follow the site, not the example. Design with `design-taste-frontend` or `hallmark`.
3. Tell the owner about any new account or cost before starting (only email alerts needs one).
4. Run the block's check, then ship with the `ship` skill.

## Adding a block

When you build something a second business would want (a booking page, a pricing table, a blog, a gallery with uploads), add it here: a short `<name>.md` recipe in the same shape, example code in `<name>/`, and a row in the table above. Example code must have passed `pnpm check` inside the repo before it is copied here.
