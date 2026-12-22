# Block: email alerts

Install the lead-capture block first: it saves leads in the Convex `leads` table. This adds the email on top. It needs one new account, Resend, which has a free tier; tell the owner that before starting.

## 1. Resend account and domain

1. The owner signs up at https://resend.com and adds their domain. Resend shows DNS records; add them where the domain's DNS lives (Vercel domain tools if the domain is on Vercel, otherwise give the owner the exact records to paste at their registrar). Wait until Resend shows the domain as verified.
2. They create an API key and paste it to you. Set it on both Convex deployments with `convex env set RESEND_API_KEY …`. Never write it to a file in the repo, and never repeat it back in chat.
3. Also set `LEAD_ALERT_TO` (where alerts go) and `EMAIL_FROM` (for example `Acme <hello@theirdomain.com>`).

## 2. Send the alert

Use the Convex Resend component (`@convex-dev/resend`): it queues, retries and does not send twice. Read its current README and `node_modules/convex/docs/` before writing the code.

- Register the component in `convex/convex.config.ts`.
- In `convex/leads.ts`, after the insert in `submit`, schedule an internal function (`ctx.scheduler.runAfter(0, …)`) that sends the email. The form must never wait on, or fail because of, the email.
- If `RESEND_API_KEY` is not set, skip sending quietly. The lead is still saved.
- The alert: subject `New lead: <name>, <company>`, body with every field and the page they came from, and `replyTo` set to the lead's email so the owner just hits reply.

## 3. Optional: auto-reply to the lead

Ask the owner first, and for the wording. Short and plain: we got your message, when they will hear back, who from. Send it from `EMAIL_FROM` with reply-to the owner.

## 4. Check and ship

Submit the form on a preview. Confirm the lead is saved, the alert arrives, and reply goes to the lead. Submit the hidden honeypot field filled in and confirm no email is sent. Then follow the `ship` skill.
