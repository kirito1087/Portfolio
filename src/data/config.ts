const config = {
  title: "Nikunj Sachdeva | AI agents and browser apps",
  description: {
    long: "Portfolio of Nikunj Sachdeva, a CS and AI student in Pune who builds AI agents in Python and browser apps in JavaScript. Projects include an HR and IT helpdesk agent on LangGraph, an ASL sign language recogniser, a hand-tracking drawing canvas and a PeerJS video call app.",
    short:
      "CS and AI student building AI agents in Python and browser apps in JavaScript.",
  },
  keywords: [
    "Nikunj",
    "portfolio",
    "AI student",
    "Python developer",
    "machine learning",
    "computer vision",
    "interactive websites",
    "web design",
    "React",
    "Next.js",
    "Python",
    "LangGraph",
    "AI agents",
    "RAG",
  ],
  author: "Nikunj Sachdeva",
  email: "nikunj.sachdeva10@gmail.com",
  site: "https://nikunj-portfolio10.netlify.app/",

  // for github stars button
  githubUsername: "kirito1087",
  githubRepo: "portfolio",

  get ogImg() {
    return `${this.site.replace(/\/+$/, "")}/assets/seo/og-image-2026-12.png`;
  },
  social: {
    twitter: "https://x.com/nikku_1087",
    linkedin: "https://www.linkedin.com/in/nikunj-sachdeva/",
    instagram: "https://www.instagram.com/nikku.ext",
    facebook: "",
    github: "https://github.com/kirito1087",
  },
};
export { config };
