/**
 * Site-wide configuration. Edit names, links, and contact details here.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  name: "Raphael Cabrera",
  url: "https://work.raphaelcabrera.com",
  description:
    "Raphael Cabrera builds and evaluates AI products. Full-stack engineer, Certified Scrum Product Owner, and statistician by training, based in Chicago.",
  locale: "en_US",

  email: "hello@raphaelcabrera.com",

  social: {
    // TODO: replace placeholder hrefs with real profile URLs.
    github: "https://github.com/rcabre95",
    linkedin: "https://www.linkedin.com/in/raphael-cabrera",
  },

  actingSite: {
    label: "raphaelcabrera.com",
    href: "https://raphaelcabrera.com",
  },

  resumePath: "/resume.pdf",

  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "Resume", href: "/resume.pdf" },
  ] satisfies NavItem[],
} as const;
