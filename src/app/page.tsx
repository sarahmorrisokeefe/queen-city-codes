import { mailto, site, xUrl } from "@/lib/site";
import { ContactForm } from "./contact-form";
import { PixelField } from "./pixel-field";
import { SignupForm } from "./signup-form";

const btn =
  "inline-flex min-h-12 items-center justify-center rounded-[10px] px-[22px] font-semibold transition-colors";

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-mono text-sm ${dark ? "text-ember" : "text-clay"}`}>
      {"// "}
      {children}
    </p>
  );
}

function XLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2H21.5l-7.5 8.57L22.8 22h-6.9l-5.4-7.06L4.3 22H1.04l8.02-9.17L.6 2h7.07l4.88 6.45L18.244 2Zm-1.21 18h1.8L6.66 3.9H4.73L17.03 20Z" />
    </svg>
  );
}

function XLink() {
  if (!site.social.x.live) {
    return (
      <span className="inline-flex items-center gap-2 text-mist">
        <XLogo className="h-4 w-4" />
        <span>@{site.social.x.handle}</span>
        <span className="rounded-full border border-ink-border px-2 py-0.5 text-xs">coming soon</span>
      </span>
    );
  }
  return (
    <a
      href={xUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-mist hover:text-ember"
    >
      <XLogo className="h-4 w-4" />
      <span>@{site.social.x.handle}</span>
    </a>
  );
}

const icons = {
  talks: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  hack: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5" />
    </>
  ),
};

const formats = [
  {
    icon: icons.talks,
    title: "Talks",
    body: "Short, practical talks by local developers. First-time speakers get help shaping their talk.",
  },
  {
    icon: icons.hack,
    title: "Hack nights",
    body: "Bring a laptop and a side project, or pair up with someone who knows the thing you want to learn.",
  },
  {
    icon: icons.people,
    title: "People",
    body: "Food, drinks and time to talk. Conversations that aren't on a video call.",
  },
];

const speakSteps = [
  { title: "Send a few sentences", body: "Email a title and what people will learn. A rough idea is fine." },
  { title: "We shape it together", body: "A quick call to pick a date and a format, plus a dry run if you want one." },
  { title: "You give the talk", body: "Ten to twenty-five minutes, to a room that wants you to do well." },
];

const sponsorAsks = [
  {
    title: "Host a meetup",
    body: "We need a space for 30 to 60 people with a screen, wifi and room for food. Uptown, South End, NoDa or nearby.",
    cta: "Offer a space",
    topic: "hosting",
  },
  {
    title: "Sponsor a night",
    body: "Cover food and drinks for one meetup. You get a thank-you on stage, your logo here and two minutes to say what you're working on or hiring for.",
    cta: "Ask about sponsoring",
    topic: "sponsoring",
  },
  {
    title: "Give swag or tools",
    body: "Stickers, licenses, credits or books to raffle. Small things go a long way at a first meetup.",
    cta: "Send something",
    topic: "sponsoring",
  },
];

export default function Home() {
  const m = site.nextMeetup;
  const when = m.date ? [m.date, m.time].filter(Boolean).join(", ") : m.month;
  const where = m.venue
    ? [m.venue, m.neighborhood ? `${m.neighborhood}, Charlotte` : "Charlotte"].join(" · ")
    : "Venue to be announced";

  return (
    <>
      <header className="relative overflow-hidden bg-ink text-paper">
        <PixelField className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
        <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/qcc-lockup-horizontal-dark.svg" alt={site.name} width={226} height={34} className="h-8 w-auto sm:h-[34px]" />
          </a>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px] font-medium">
            <a href="#next" className="hidden text-paper hover:text-ember md:inline">Next meetup</a>
            <a href="#events" className="hidden text-paper hover:text-ember md:inline">Events</a>
            <a href="#about" className="hidden text-paper hover:text-ember md:inline">About</a>
            <a href="#speak" className="hidden text-paper hover:text-ember md:inline">Speak</a>
            <a href="#sponsor" className="hidden text-paper hover:text-ember md:inline">Sponsor &amp; host</a>
            <a href="#contact" className={`${btn} min-h-11 bg-ember px-[18px] text-[15px] text-ink hover:bg-ember-light`}>
              Say hello
            </a>
          </nav>
        </div>

        <div
          id="top"
          className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-5 pb-24 pt-14 sm:px-8 sm:pt-[72px] lg:grid-cols-2"
        >
          <div className="flex flex-col gap-6">
            <Eyebrow dark>Charlotte, NC developer meetup</Eyebrow>
            <h1 className="font-display text-[clamp(44px,6vw,76px)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
              The Queen City writes code.
            </h1>
            <p className="max-w-[520px] text-[19px] leading-relaxed text-haze">
              A meetup for Charlotte developers of every stack and every level. Practical talks from people who live
              here, good food, and time to actually meet each other.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={m.rsvpUrl ?? "#signup"} className={`${btn} bg-ember text-ink hover:bg-ember-light`}>
                Save a seat for January
              </a>
              <a href="#contact-speaking" className={`${btn} border-[1.5px] border-ink-border text-paper hover:border-ember`}>
                Pitch a talk
              </a>
            </div>
          </div>

          <article
            id="next"
            aria-labelledby="next-title"
            className="flex scroll-mt-6 flex-col gap-5 rounded-[18px] border border-ink-line bg-ink-raised p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-md bg-ember px-2.5 py-1.5 font-mono text-[13px] text-ink">
                Meetup #{String(m.number).padStart(3, "0")}
              </span>
              <span className="font-mono text-[13px] text-mist">Free to attend</span>
            </div>
            <h2 id="next-title" className="font-display text-[32px] font-bold leading-tight tracking-[-0.02em] text-white">
              {m.title}
            </h2>
            <p className="leading-relaxed text-haze">{m.blurb}</p>
            <dl className="grid gap-4 border-t border-ink-line pt-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-mist">When</dt>
                <dd className="mt-1 font-semibold leading-snug text-white">{when}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-mist">Where</dt>
                <dd className="mt-1 font-semibold leading-snug text-white">
                  {m.venue && m.mapUrl ? (
                    <a
                      href={m.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ember decoration-2 underline-offset-4 hover:text-ember"
                    >
                      {where}
                      <span className="sr-only"> (opens Google Maps)</span>
                    </a>
                  ) : (
                    where
                  )}
                </dd>
              </div>
            </dl>
            {m.rsvpUrl ? (
              <a href={m.rsvpUrl} className={`${btn} bg-ember text-ink hover:bg-ember-light`}>
                RSVP
              </a>
            ) : (
              <div id="signup" className="scroll-mt-6 border-t border-ink-line pt-5">
                <SignupForm />
              </div>
            )}
          </article>
        </div>
      </header>

      <main className="flex-1">
        <section id="events" aria-labelledby="events-title" className="mx-auto flex max-w-[1180px] scroll-mt-6 flex-col gap-10 px-5 pt-[104px] sm:px-8">
          <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Eyebrow>events</Eyebrow>
              <h2 id="events-title" className="font-display text-[clamp(34px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em]">
                Upcoming events
              </h2>
            </div>
            <p className="text-lg leading-[1.65] text-slate">
              Every meetup, hack night and social, straight from our Luma calendar. Pick one and RSVP in a couple of
              clicks.
            </p>
          </div>
          <iframe
            src={`https://luma.com/embed/calendar/${site.luma.calendarId}/events`}
            title={`${site.name} events on Luma`}
            loading="lazy"
            allowFullScreen
            className="h-[560px] w-full rounded-2xl border border-rule bg-white"
          />
        </section>

        <section id="about" aria-labelledby="about-title" className="mx-auto flex max-w-[1180px] flex-col gap-12 px-5 pb-[88px] pt-[104px] sm:px-8">
          <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Eyebrow>about</Eyebrow>
              <h2 id="about-title" className="font-display text-[clamp(34px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em]">
                A room full of Charlotte builders, once a month.
              </h2>
            </div>
            <p className="text-lg leading-[1.65] text-slate">
              Queen City Codes started because Charlotte has a lot of developers and not many places to meet them. We
              start with Laravel in January and grow from there: frontend, backend, mobile, data, whatever the room
              wants to learn next. New coders and twenty-year veterans are equally welcome.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {formats.map((f) => (
              <div key={f.title} className="flex flex-col gap-2.5 rounded-2xl border border-rule bg-white p-7">
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-clay">
                  {f.icon}
                </svg>
                <h3 className="font-display text-[21px] font-bold">{f.title}</h3>
                <p className="leading-relaxed text-slate">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="speak" aria-labelledby="speak-title" className="border-y border-rule bg-sand">
          <div className="mx-auto grid max-w-[1180px] gap-x-16 gap-y-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>speak</Eyebrow>
              <h2 id="speak-title" className="font-display text-[clamp(34px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em]">
                You have a talk in you.
              </h2>
              <p className="text-lg leading-[1.65] text-slate">
                Something you built, a bug that took a week, a tool you can&rsquo;t stop recommending. If it helped you,
                it will help this room. Talks run 10 to 25 minutes, and we pair first-timers with a mentor.
              </p>
              <div>
                <a href="#contact-speaking" className={`${btn} bg-ink text-white hover:bg-clay-deep`}>
                  Pitch a talk
                </a>
              </div>
            </div>
            <ol className="flex flex-col gap-3.5">
              {speakSteps.map((s, i) => (
                <li key={s.title} className="flex gap-[18px] rounded-[14px] bg-white px-6 py-[22px]">
                  <span className="font-mono text-[15px] leading-relaxed text-clay">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong className="text-[17px]">{s.title}</strong>
                    <p className="mt-1 leading-relaxed text-slate">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="sponsor" aria-labelledby="sponsor-title" className="mx-auto flex max-w-[1180px] flex-col gap-10 px-5 py-[104px] sm:px-8">
          <div className="flex max-w-[720px] flex-col gap-4">
            <Eyebrow>sponsor &amp; host</Eyebrow>
            <h2 id="sponsor-title" className="font-display text-[clamp(34px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em]">
              Put your name in front of Charlotte&rsquo;s developers.
            </h2>
            <p className="text-lg leading-[1.65] text-slate">
              Every meetup is free to attend, so we rely on local companies to cover the room and the food. In return
              you meet the people you want to hire and work with.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {sponsorAsks.map((a) => (
              <div key={a.title} className="flex flex-col gap-3.5 rounded-2xl border border-rule bg-white p-8">
                <h3 className="font-display text-2xl font-bold">{a.title}</h3>
                <p className="leading-relaxed text-slate">{a.body}</p>
                <a href={`#contact-${a.topic}`} className="mt-auto font-semibold text-clay hover:text-clay-deep">
                  {a.cta} &rarr;
                </a>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[1.5px] border-dashed border-[#CFC7B6] p-7">
            <p className="font-mono text-sm text-slate">{"// sponsors & hosts"}</p>
            <p className="text-slate">Your logo here. Founding sponsor spots are open for {site.launchYear}.</p>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-4 bg-ink text-paper">
          <div className="mx-auto grid max-w-[1180px] gap-x-16 gap-y-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow dark>say hello</Eyebrow>
              <h2 id="contact-title" className="font-display text-[clamp(34px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                Questions, ideas, a venue to offer?
              </h2>
              <p className="text-lg leading-[1.65] text-haze">
                Send a note here or email us directly. A real person reads every message.
              </p>
              <a
                href={mailto()}
                className="font-display text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em] text-ember underline decoration-2 underline-offset-8 [overflow-wrap:anywhere] hover:text-ember-light"
              >
                {site.email}
              </a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-line bg-ink">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-7 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {site.launchYear} {site.name} · {site.location} · Organized by{" "}
            <a
              href={site.organizer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper underline decoration-ink-border underline-offset-4 hover:text-ember hover:decoration-ember"
            >
              {site.organizer.name}
            </a>
          </p>
          <XLink />
        </div>
      </footer>
    </>
  );
}
