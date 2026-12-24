/** Homepage copy. */
export const hero = {
  lines: ["I build hardware,", "circuits,", "and practical systems."],
  /** The line that ends in the capsule of cycling project covers. */
  capsuleLine: 1,
  intro:
    "Dev Sahay is an Electrical Engineering student at Oregon Tech's Portland Metro campus, exploring digital logic, embedded systems, and hands-on hardware builds.",
};

export const selectedWork = {
  title: "Recent projects",
  /** How many featured projects the homepage shows. */
  limit: 5,
};

/** The paragraph that lights up word by word as it scrolls past. */
export const manifesto = {
  /** Read out by screen readers; the section has no visible heading. */
  label: "About me",
  text: "Most things are easier to understand when you take them apart and build them yourself.",
  link: { label: "About me", href: "/studio/" },
};

export const servicesBlock = {
  title: "Focus areas",
  link: { label: "View focus areas", href: "/services/" },
};

export const figures = [
  { value: 2026, suffix: "", label: "Started EE at Oregon Tech" },
  { value: 18, suffix: "+", label: "Months in robotics outreach" },

];

export const journalBlock = {
  title: "Notes & lab log",
  link: { label: "Read the notes", href: "/journal/" },
};