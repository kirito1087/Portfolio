const config = {
  title: "Nikunj Sachdeva | Full-Stack AI Developer",
  description: {
    long: "Explore the portfolio of Nikunj Sachdeva, a CS & AI student building AI agents and full-stack web apps. Projects range from a browser-based Facial Emotion Recognition tool to an HR/IT helpdesk agent built on LangGraph. Let's build something together!",
    short:
      "CS & AI student building AI agents and full-stack web apps.",
  },
  keywords: [
    "Nikunj",
    "portfolio",
    "full-stack developer",
    "AI student",
    "AI agent engineer",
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
