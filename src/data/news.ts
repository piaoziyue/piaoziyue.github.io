export interface News {
  date: string;
  icon?: string;
  title: string;
  titleHtml?: string;
  link?: string;
}

export const newsData: News[] = [
  // If you don't want to show news, just make the array empty.
  {
    date: "2026 Dec",
    icon: "📄",
    title:
      "ScapuLearn accepted to CHI 2027 after lots of hard work! Congrats to Kyungyeon and all co-authors!",
    titleHtml: `<em>ScapuLearn</em> accepted to CHI 2027 after lots of hard work! Congrats to Kyungyeon and all co-authors!`,
  },
  {
    date: "2026 Dec",
    icon: "📄",
    title:
      "SomaSoni accepted as a poster & demo at the AAAI 2027 CLIP workshop!",
    titleHtml: `<em>SomaSoni</em> accepted as a poster &amp; demo at the <a href="https://sites.google.com/view/clip27/home?authuser=0" target="_blank" rel="noopener noreferrer">AAAI 2027 CLIP workshop</a>!`,
    link: "https://sites.google.com/view/clip27/home?authuser=0",
  },
  {
    date: "2026 Nov",
    icon: "🌟",
    title: "Selected as an EECS Rising Star — see you at UW Seattle!",
    titleHtml: `Selected as an <a href="https://risingstars-eecs.mit.edu/" target="_blank" rel="noopener noreferrer">EECS Rising Star</a> — see you at UW Seattle!`,
    link: "https://risingstars-eecs.mit.edu/",
  },
  {
    date: "2026 Nov",
    icon: "🤝",
    title: "Our CHI 2027 meet-up, Inhale, Exhale, Interact, was accepted!",
    titleHtml: `Our CHI 2027 meet-up, <a href="https://breathing-and-body-chi2027.vercel.app/" target="_blank" rel="noopener noreferrer">Inhale, Exhale, Interact</a>, was accepted!`,
    link: "https://breathing-and-body-chi2027.vercel.app/",
  },
  {
    date: "2026 Oct",
    icon: "✈️",
    title:
      "Visiting researcher at Keio University (KMD) with Prof. Akira Kato & Dr. Kanyu Chen.",
    titleHtml: `Visiting researcher at <a href="https://www.kmd.keio.ac.jp/" target="_blank" rel="noopener noreferrer">Keio University (KMD)</a> with Prof. Akira Kato &amp; Dr. Kanyu Chen.`,
    link: "https://www.kmd.keio.ac.jp/",
  },
  {
    date: "2026 Oct",
    icon: "🌟",
    title:
      "Received the N2Women Young Researcher Fellowship at UbiComp/ISWC 2026!",
    titleHtml: `Received the <a href="https://www.ubicomp.org/ubicomp-iswc-2026/n2women-event/" target="_blank" rel="noopener noreferrer">N2Women Young Researcher Fellowship</a> at UbiComp/ISWC 2026!`,
    link: "https://www.ubicomp.org/ubicomp-iswc-2026/n2women-event/",
  },
  {
    date: "2026 Sep",
    icon: "🎙️",
    title: "Lightning talk at the SIGGRAPH SPARKS series (Oct 9–10).",
    titleHtml: `Lightning talk at the <a href="https://dac.siggraph.org/sparks/2026-09-13_future-human-textile-existence/" target="_blank" rel="noopener noreferrer">SIGGRAPH SPARKS</a> series (Oct 9–10).`,
    link: "https://dac.siggraph.org/sparks/2026-09-13_future-human-textile-existence/",
  },
  {
    date: "2026 Aug",
    icon: "🎨",
    title: "GummiSoma exhibited at the UbiComp/ISWC 2026 Design Exhibition.",
    titleHtml: `<em>GummiSoma</em> exhibited at the <a href="https://www.ubicomp.org/ubicomp-iswc-2026/" target="_blank" rel="noopener noreferrer">UbiComp/ISWC 2026</a> Design Exhibition.`,
    link: "https://www.ubicomp.org/ubicomp-iswc-2026/",
  },
  {
    date: "2026 Jul",
    icon: "🎤",
    title:
      "First artist residency at Bled Contemporary Music Week with .abeceda as an augmented singer.",
    titleHtml: `First artist residency at Bled Contemporary Music Week with <a href="https://abeceda.io/" target="_blank" rel="noopener noreferrer">.abeceda</a> as an augmented singer.`,
    link: "https://abeceda.io/",
  },
  {
    date: "2026 Jun",
    icon: "💺",
    title:
      "Serving as Student Volunteer Chair of ISMIR 2026 and Design Chair of NIME 2027.",
    titleHtml: `Serving as Student Volunteer Chair of <a href="https://ismir2026.ismir.net/" target="_blank" rel="noopener noreferrer">ISMIR 2026</a> and Design Chair of <a href="https://www.nime2027.org/" target="_blank" rel="noopener noreferrer">NIME 2027</a>.`,
  },
  {
    date: "2026 May",
    icon: "📄",
    title: "Journal article presented as a poster at EuroHaptics 2026 (Jul 8).",
    titleHtml: `Journal article presented as a poster at <a href="https://eurohaptics.org/ehc2026/program/previous-published-paper-session/#PPP-D" target="_blank" rel="noopener noreferrer">EuroHaptics 2026</a> (Jul 8).`,
    link: "https://eurohaptics.org/ehc2026/program/previous-published-paper-session/#PPP-D",
  },
  {
    date: "2026 May",
    icon: "🤝",
    title: "Organizing the 2026 CIRMMT Student Symposium (May 21).",
    titleHtml: `Organizing the <a href="https://www.cirmmt.org/en/events/general-assembly/21-may-2026-ss-ga" target="_blank" rel="noopener noreferrer">2026 CIRMMT Student Symposium</a> (May 21).`,
    link: "https://www.cirmmt.org/en/events/general-assembly/21-may-2026-ss-ga",
  },
  {
    date: "2026 Apr",
    icon: "📄",
    title: "Full paper and workshop paper accepted at NIME 2026!",
    titleHtml: `<a href="https://nime2026.org/proceedings/52.html" target="_blank" rel="noopener noreferrer">Full paper</a> and <a href="https://piaoziyue.github.io/RMIs_workshop" target="_blank" rel="noopener noreferrer">workshop paper</a> accepted at NIME 2026!`,
  },
  {
    date: "2026 Mar",
    icon: "📄",
    title:
      "Workshop paper accepted at Body Transformation Experiences (CHI 2026).",
    titleHtml: `Workshop paper accepted at <a href="https://imbodylab.com/chi26-body-transformation-workshop/" target="_blank" rel="noopener noreferrer">Body Transformation Experiences</a> (CHI 2026).`,
    link: "https://imbodylab.com/chi26-body-transformation-workshop/",
  },
];
