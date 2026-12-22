# Block: lead capture

A form that saves a lead (name, work email, company, what they need, the page they came from) to a Convex `leads` table with a status (new, contacted, won, lost). Spam protection is built in: a hidden honeypot field, length limits, and one submission per email per minute.

Working code is in `lead-capture/`. It was written against this repo and tested; copy it, then fit it to the site.

| File here | Goes to |
| --- | --- |
| `lead-capture/schema.ts` | merge the `leadStatus` export and the `leads` table into `packages/backend/convex/schema.ts` (keep the tables already there) |
| `lead-capture/leads.ts` | `packages/backend/convex/leads.ts` |
| `lead-capture/lead-form.tsx` | `apps/web/components/lead-form.tsx` |

Then:

1. Push the functions (`pnpm backend:push`) so `convex/_generated` picks up `api.leads`.
2. Put `<LeadForm />` where the page asks the visitor to get in touch. Restyle it to the site's design; change the fields and wording to the business (a quote form, a demo request, a booking enquiry). If you add or remove a field, change the schema, the `submit` validator and the form together.
3. Check: submit once and see the row (`leads:recent` through the Convex MCP); submit again within a minute and with the hidden `website` field filled, and confirm neither is saved.

`submit` is the only public function. `recent` and `setStatus` are internal: they are how Claude shows the owner their leads ("any new leads this week?") before there is an admin page. The admin page is the sign-in block; the "New lead" email is the email-alerts block.
