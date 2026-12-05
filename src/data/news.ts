export interface News {
  date: string;
  title: string;
  titleHtml?: string;
  link?: string;
}

export const newsData: News[] = [
  // If you don't want to show news, just make the array empty.
  {
    date: "December 2026",
    title:
      "\"SomaSoni: Co-Exploring Vocal Timbre with a Reinforcement Learning Co-Sensing Agent\", has been accepted as a poster and demo at the AAAI 2027 Creative AI for Live Interactive Performances (CLIP) workshop!",
    link: "https://sites.google.com/view/clip27/home?authuser=0",
  },
  {
    date: "November 2026",
    title:
      "Honored to be selected as an EECS Rising Star! See you in Seattle at the University of Washington!",
    link: "https://risingstars-eecs.mit.edu/",
  },
  {
    date: "November 2026",
    title:
      "Our CHI 2027 meet-up, \"Inhale, Exhale, Interact: A Meetup for the Breathing & Body-Centred HCI Community\", has been accepted!",
    link: "https://breathing-and-body-chi2027.vercel.app/",
  },
  {
    date: "October 2026",
    title: "I am a visiting researcher at Keio University Graduate School of Media Design (KMD) hosted by Prof. Akira Kato and Dr. Kanyu Chen.",
    link: "https://www.kmd.keio.ac.jp/",
  },
  {
    date: "October 2026",
    title: "Honored to receive the N2Women Young Researcher Fellowship at UbiComp/ISWC 2026!",
    link: "https://www.ubicomp.org/ubicomp-iswc-2026/n2women-event/",
  },
  {
    date: "September 2026",
    title: "I will give a lightning talk at SIGGRAPH SPARKS series on October 9&10.",
    link: "https://dac.siggraph.org/sparks/2026-09-13_future-human-textile-existence/",
  },
 {
    date: "August 2026",
    title: "GummiSoma will be shown at the UbiComp/ISWC 2026 Design Exhibition.",
    link: "https://www.ubicomp.org/ubicomp-iswc-2026/",
  },
  {
    date: "July 2026",
    title: "Excited to announce my first artist residency at the Bled Contemporary Music Week with .abeceda! Here marks the start of my path as an augmented singer ;)",
    link: "https://abeceda.io/",
  },
  {
    date: "June 2026",
    title: "I will serve as the Student Volunteer Chair of ISMIR 2026 and Design Chair of NIME 2027.",
    titleHtml: `I will serve as the Student Volunteer Chair of <a href="https://ismir2026.ismir.net/" target="_blank" rel="noopener noreferrer" class="underline hover:text-zinc-600">ISMIR 2026</a> and Design Chair of <a href="https://www.nime2027.org/" target="_blank" rel="noopener noreferrer" class="underline hover:text-zinc-600">NIME 2027</a>.`, // 
  },
  {
    date: "May 2026",
    title: "A published journal article will be presented as a poster at EuroHaptics 2026, session D on July 8th.",
    link: "https://eurohaptics.org/ehc2026/program/previous-published-paper-session/#PPP-D",
  },
  {
    date: "May 2026",
    title: "We are organizing the 2026 CIRMMT Student Symposium on May 21 2026.",
    link: "https://www.cirmmt.org/en/events/general-assembly/21-may-2026-ss-ga",
  },
  {
    date: "April 2026",
    title: "A full paper and a workshop paper have been accepted at NIME 2026!",
    titleHtml: `<a href="https://nime2026.org/proceedings/52.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-zinc-600">A full paper</a> and a <a href="https://piaoziyue.github.io/RMIs_workshop" target="_blank" rel="noopener noreferrer" class="underline hover:text-zinc-600">workshop paper</a> have been accepted at NIME 2026!`,
  },
  {
    date: "March 2026",
    title: "A workshop paper has been accepted at the Body Transformation Experiences workshop at CHI 2026.",
    link: "https://imbodylab.com/chi26-body-transformation-workshop/",
  },
];
