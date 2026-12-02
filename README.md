# queen-city-codes

Home page for Queen City Codes, live at [queencity.codes](https://queencity.codes).

Next.js 16 (App Router) + Tailwind 4, deployed on Vercel. The contact form sends mail through [Resend](https://resend.com).

## Local dev

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Group details (name, launch year, X handle) live in `src/lib/site.ts`. When the X account exists, set `social.x.live` to `true` and the "coming soon" badge turns into a real link.

## Setup checklist

### 1. Deploy on Vercel
1. Vercel dashboard → **Add New → Project** → import this GitHub repo. Defaults are fine.
2. Project → **Settings → Domains** → add `queencity.codes` (and `www.queencity.codes`, redirecting to the apex). Since the domain was bought on Vercel, DNS is already managed there.

### 2. Resend (contact form sending)
1. Resend → **Domains → Add domain** → `queencity.codes`.
2. Add the DNS records Resend shows (DKIM TXT, plus the SPF TXT and MX on the `send` subdomain) in Vercel → **Domains → queencity.codes → DNS Records**. These live on subdomains, so they don't collide with a mailbox provider's MX on the root domain.
3. Once verified, create an API key with **Sending access** limited to `queencity.codes`.
4. Vercel project → **Settings → Environment Variables**: add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (see `.env.example`), then redeploy.

### 3. Real inboxes (`sarah@`, `events@`)
Resend sends mail; it isn't a mailbox you read and reply from. Pick one of these and add its MX records on the root domain in Vercel DNS:

- **Full mailbox (recommended once the group is real):** Google Workspace, Fastmail, or Zoho Mail. Each user is a mailbox; `events@` can be an alias or group on your account.
- **Free/cheap to start:** a forwarding service (e.g. ImprovMX) that forwards `*@queencity.codes` to your personal inbox. To reply *as* `events@`, add it in Gmail under **Settings → Accounts → Send mail as**, using Resend's SMTP (`smtp.resend.com`, user `resend`, password = an API key).

Either way, keep one SPF record on the root that includes your mailbox provider, and add DMARC (`_dmarc` TXT, start with `v=DMARC1; p=none;`).

## Before launch
- Swap the placeholder copy and add the real first meetup date in `src/app/page.tsx`.
- Add an OG image (`src/app/opengraph-image.png`) and a custom favicon.
- Consider rate limiting the contact action (e.g. Vercel BotID or Upstash) if spam shows up. There's a honeypot field already.
