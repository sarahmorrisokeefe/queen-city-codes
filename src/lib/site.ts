// Single place to edit the group's details.
export const site = {
  name: "Queen City Codes",
  domain: "queencity.codes",
  url: "https://queencity.codes",
  location: "Charlotte, NC",
  region: "the Charlotte area",
  tagline: "A developer meetup for the Charlotte area.",
  description:
    "Queen City Codes is a new developer meetup for Charlotte, NC and the surrounding area, launching in 2027: talks, hack nights, and good company for people who write code.",
  launchYear: 2027,
  social: {
    x: {
      handle: "queencitycodes",
      // Flip to true once the account exists so the link goes live.
      live: false,
    },
  },
} as const;

export const xUrl = `https://x.com/${site.social.x.handle}`;
