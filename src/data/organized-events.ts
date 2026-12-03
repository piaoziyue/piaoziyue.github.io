export interface OrganizedEvent {
  date: string; // shown after the venue, e.g. "October 2026"
  title: string; // the event's own name
  venue: string; // the conference or host it belongs to, e.g. "UbiComp/ISWC" or "CIRMMT"
  link: string;
  imageUrl?: string; // optional photo, shown on the left like publications
}

export const organizedEventsData: OrganizedEvent[] = [
  {
    date: "October 2026",
    title: "N2Women Panel Discussion",
    venue: "UbiComp/ISWC 2026",
    link: "https://www.ubicomp.org/ubicomp-iswc-2026/n2women-event/",
  },
  {
    date: "June 2026",
    title: "Respiratory Musical Interfaces (RMIs) Workshop",
    venue: "NIME 2026",
    link: "https://piaoziyue.github.io/RMIs_workshop",
  },
  {
    date: "May 2026",
    title: "Student Symposium 2026",
    venue: "CIRMMT",
    link: "https://www.cirmmt.org/en/events/general-assembly/21-may-2026-ss-ga",
  },
  {
    date: "May 2025",
    title: "Student Colloquium (COBS) 2025",
    venue: "CIRMMT, OICRM and BRAMS",
    link: "https://www.ccob-cobs.org/edition-2025",
  },
  {
    date: "May 2024",
    title: "Tech-Enhanced Music Education Symposium (TEMES) 2024",
    venue: "CIRMMT",
    link: "https://www.cirmmt.org/en/events/special/temes_may-9",
  },
];
