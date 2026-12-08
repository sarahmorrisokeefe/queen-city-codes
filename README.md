# queen-city-codes

Home page for Queen City Codes, live at [queencity.codes](https://queencity.codes).

Next.js 16 (App Router) + Tailwind 4, deployed on Vercel. The contact form sends mail through [Resend](https://resend.com).

## Local dev

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Group details (name, launch year, X handle, and the next meetup's date, venue and RSVP link) live in `src/lib/site.ts`. Brand colors and fonts follow the brand kit v1 (Uptown Ink, Paper, Red Clay, Ember; Bricolage Grotesque, Inter, DM Mono) and are defined in `src/app/globals.css`. Logos, favicons and the OG image are in `public/`. When the X account exists, set `social.x.live` to `true` and the "coming soon" badge turns into a real link.

## Setup checklist

### 1. Deploy on Vercel
1. Vercel dashboard → **Add New → Project** → import this GitHub repo. Defaults are fine.
2. Project → **Settings → Domains** → add `queencity.codes` (and `www.queencity.codes`, redirecting to the apex). Since the domain was bought on Vercel, DNS is already managed there.

### 2. Resend (contact form sending)
1. Resend → **Domains → Add domain** → `queencity.codes`.
2. Use Resend's Vercel connect option and click **Allow**. It creates `send` and `rsend` CNAMEs plus a `resend._domainkey` TXT (DKIM). (Done.) These live on subdomains, so they don't collide with a mailbox provider's MX on the root domain.
3. Once verified, create an API key with **Sending access** limited to `queencity.codes`.
4. Vercel project → **Settings → Environment Variables**: add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (see `.env.example`), then redeploy.

### 2b. Mailing list ("Notify me" signup)
The meetup card's email signup adds people to Resend Contacts (`src/app/signup-actions.ts`).
1. Resend → **Audience → Segments**: create a segment such as "Meetup updates" and copy its ID.
2. Create a **Full access** API key (sending-only keys can't add contacts).
3. Vercel → Environment Variables: add `RESEND_CONTACTS_API_KEY` (that key) and `RESEND_SEGMENT_ID`, then redeploy.
4. To announce a meetup, send a Resend **Broadcast** to that segment.

### 3. Real inboxes (`sarah@`, `events@`)
Resend sends mail; it isn't a mailbox you read and reply from. Pick one of these and add its MX records on the root domain in Vercel DNS:

- **Full mailbox (recommended once the group is real):** Google Workspace, Fastmail, or Zoho Mail. Each user is a mailbox; `events@` can be an alias or group on your account.
- **Free/cheap to start:** a forwarding service (e.g. ImprovMX) that forwards `*@queencity.codes` to your personal inbox. To reply *as* `events@`, add it in Gmail under **Settings → Accounts → Send mail as**, using Resend's SMTP (`smtp.resend.com`, user `resend`, password = an API key).

Either way, keep one SPF record on the root that includes your mailbox provider, and add DMARC (`_dmarc` TXT, start with `v=DMARC1; p=none;`).

## Before launch
- Fill in the first meetup's date, time, venue and RSVP link in `src/lib/site.ts`.
- Consider rate limiting the contact action (e.g. Vercel BotID or Upstash) if spam shows up. There's a honeypot field already.
