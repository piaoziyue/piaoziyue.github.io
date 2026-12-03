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
    imageUrl: "/assets/img/events/n2women-ubicomp-2026.jpg",
  },
  {
    date: "June 2026",
    title: "Respiratory Musical Interfaces (RMIs) Workshop",
    venue: "NIME 2026",
    link: "https://piaoziyue.github.io/RMIs_workshop",
    imageUrl: "/assets/img/events/rmis-nime-2026.jpg",
  },
  {
    date: "May 2026",
    title: "Student Symposium 2026",
    venue: "CIRMMT",
    link: "https://www.cirmmt.org/en/events/general-assembly/21-may-2026-ss-ga",
    imageUrl: "/assets/img/events/cirmmt-student-symposium-2026.jpg",
  },
  {
    date: "May 2025",
    title: "Student Colloquium (COBS) 2025",
    venue: "CIRMMT, OICRM and BRAMS",
    link: "https://www.ccob-cobs.org/edition-2025",
    imageUrl: "/assets/img/events/cobs-2025.jpg",
  },
  {
    date: "May 2024",
    title: "Tech-Enhanced Music Education Symposium (TEMES) 2024",
    venue: "CIRMMT",
    link: "https://www.cirmmt.org/en/events/special/temes_may-9",
    imageUrl: "/assets/img/events/temes-2024.jpg",
  },
];
