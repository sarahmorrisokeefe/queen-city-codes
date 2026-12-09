// Single place to edit the group's details.
export const site = {
  name: "Queen City Codes",
  domain: "queencity.codes",
  url: "https://queencity.codes",
  email: "hello@queencity.codes",
  location: "Charlotte, NC",
  region: "the Charlotte area",
  tagline: "A developer meetup for the Charlotte area.",
  description:
    "Queen City Codes is a new developer meetup for Charlotte, NC and the surrounding area, launching in 2027: talks, hack nights, and good company for people who write code.",
  launchYear: 2027,
  // Credited in the footer. Swap url to https://sarahmokeefe.com when it's ready.
  organizer: {
    name: "Sarah O'Keefe",
    url: "https://okeefesarah.com",
  },
  social: {
    x: {
      handle: "queencitycodes",
      live: true,
    },
  },
  // Luma calendar shown in the "Upcoming events" section.
  luma: {
    calendarId: "cal-e10dWW9EP0KxRtJ",
  },
  // The next meetup. Fill in date, time, venue and rsvpUrl as they're set;
  // anything left null shows as "to be announced" on the home page.
  nextMeetup: {
    number: 1,
    month: "January 2027",
    title: "Our first meetup",
    blurb:
      "The kickoff. We're planning a Laravel talk, then food, drinks, and time to meet the people building things around Charlotte.",
    date: null as string | null, // e.g. "Thursday, January 21, 2027"
    time: null as string | null, // e.g. "6:30–8:30 PM"
    venue: null as string | null, // e.g. "Packard Place"
    neighborhood: null as string | null, // e.g. "Uptown"
    rsvpUrl: null as string | null, // e.g. a Luma or Meetup link
  },
} as const;

export const xUrl = `https://x.com/${site.social.x.handle}`;
export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
