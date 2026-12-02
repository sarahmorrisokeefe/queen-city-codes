import { site, xUrl } from "@/lib/site";
import { ContactForm } from "./contact-form";

function Crown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M4 24h24l2-14-7 5-7-9-7 9-7-5 2 14Zm0 2h24v2H4v-2Z" />
    </svg>
  );
}

function XLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2H21.5l-7.5 8.57L22.8 22h-6.9l-5.4-7.06L4.3 22H1.04l8.02-9.17L.6 2h7.07l4.88 6.45L18.244 2Zm-1.21 18h1.8L6.66 3.9H4.73L17.03 20Z" />
    </svg>
  );
}

function XLink({ className = "" }: { className?: string }) {
  if (!site.social.x.live) {
    return (
      <span className={`inline-flex items-center gap-2 text-muted ${className}`}>
        <XLogo className="h-4 w-4" />
        <span>@{site.social.x.handle}</span>
        <span className="rounded-full border border-line px-2 py-0.5 text-xs">coming soon</span>
      </span>
    );
  }
  return (
    <a
      href={xUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 hover:text-gold ${className}`}
    >
      <XLogo className="h-4 w-4" />
      <span>@{site.social.x.handle}</span>
    </a>
  );
}

const formats = [
  {
    title: "Talks",
    body: "Short, practical talks from local developers. First-time speakers very welcome.",
  },
  {
    title: "Hack nights",
    body: "Bring a laptop and a side project, or pair up with someone new.",
  },
  {
    title: "Socials",
    body: "Snacks, drinks, and conversations that aren't on a video call.",
  },
];

const asks = [
  { title: "Speak", body: "Have something you learned the hard way? We want a talk about it." },
  { title: "Host", body: "Got a space that fits 30 to 60 people? Help us find a home." },
  { title: "Sponsor", body: "Food, drinks, and swag keep a meetup going. Let's talk." },
];

export default function Home() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <Crown className="h-6 w-6 text-gold" />
          {site.name}
        </a>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a href="#about" className="hidden hover:text-foreground sm:inline">About</a>
          <a href="#involved" className="hidden hover:text-foreground sm:inline">Get involved</a>
          <a
            href="#contact"
            className="rounded-full bg-royal px-4 py-1.5 font-medium text-white hover:brightness-110 dark:text-ink"
          >
            Contact
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-6 sm:pt-24">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-gold" />
            {site.location} · Launching {site.launchYear}
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            The Queen City <span className="text-royal">writes code</span>
            <span className="text-gold">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{site.tagline} Talks, hack nights,
            and a room full of people who get it, from Uptown to the suburbs.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:brightness-110"
            >
              Get in touch
            </a>
            <XLink />
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight">What to expect</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Every skill level, every stack, anywhere around Charlotte. Whether you shipped your first app last week or
              you’ve been on call since dial-up, there’s a seat for you.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {formats.map((f) => (
                <div key={f.title} className="rounded-2xl border border-line bg-background p-6">
                  <Crown className="h-5 w-5 text-gold" />
                  <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* First meetup */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-6 rounded-3xl bg-royal p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12 dark:text-ink">
            <div>
              <p className="font-mono text-sm opacity-80">First meetup</p>
              <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{site.launchYear}. Date and venue TBA.</p>
              <p className="mt-2 opacity-85">Drop us a line and we’ll let you know when it’s set.</p>
            </div>
            <a
              href="#contact"
              className="shrink-0 self-start rounded-full bg-gold px-6 py-3 font-semibold text-ink hover:brightness-110 sm:self-auto"
            >
              Keep me posted
            </a>
          </div>
        </section>

        {/* Get involved */}
        <section id="involved" className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Get involved</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {asks.map((a) => (
              <div key={a.title} className="border-t-2 border-gold pt-4">
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-muted">{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line bg-surface">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Say hello</h2>
              <p className="mt-3 text-muted">
                Questions, talk ideas, venue offers, sponsorships. It all lands in our inbox.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-gold" />
            © {site.launchYear} {site.name}
          </p>
          <XLink />
        </div>
      </footer>
    </>
  );
}
