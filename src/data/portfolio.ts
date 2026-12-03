export interface Portfolio {
  title: string;
  description: string;
  imageUrl?: string;
  imageUrlDark?: string; // optional version shown in dark mode
  projectUrl?: string;
}

export const portfolioData: Portfolio[] = [
  {
    // Artwork portfolio lives in public/artworks/ and is served at piaoziyue.github.io/artworks/
    title: "Interactive Artworks",
    description: "",
    projectUrl: "/artworks/",
    imageUrl:
      "/assets/img/portfolio/performance/per_dao.png",
  },
  // Example entry
  {
    title: "Singing Rehearsal Recordings",
    description: "",
    //   "A framework for discovering causal relationships in high-dimensional time series data using state-of-the-art machine learning techniques.",
    projectUrl: "https://youtu.be/FhGFUh8TIeQ?si=Z4wfFsNRiujNLKW-",
    imageUrl:
      "/assets/img/portfolio/performance/per_sing_setu.png",
  },
  // {
  //   title: "Automatic Re-arrangement with Compositional Style Transfer",
  //   description: "",
  //   // description:
  //   //   "A framework for discovering causal relationships in high-dimensional time series data using state-of-the-art machine learning techniques.",
  //   // technologies: ["Python", "PyTorch", "React"],
  //   projectUrl: "https://youtu.be/Yj4AGCS4tXE?si=FLEd-sKWIHLDHxlO",
  //   imageUrl:
  //     "/assets/img/portfolio/performance/choir.png",
  //   // codeUrl: "https://github.com/username/project",
  // },
  {
    title: "Photography 📷 & Design 🧑‍🎨",
    description: "",
    //   "A framework for discovering causal relationships in high-dimensional time series data using state-of-the-art machine learning techniques.",
    projectUrl: "https://www.flickr.com/photos/200919940@N02/",
    imageUrl:
      "/assets/img/portfolio/photo/pho4.jpg",
  },
];
