import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  langgraph: {
    title: "LangGraph",
    bg: "black",
    fg: "white",
    icon: <span className="text-sm font-bold">LG</span>,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  three: {
    title: "Three.js",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "northwind",
    category: "AI Agents",
    title: "Northwind Helpdesk Agent",
    src: "/assets/projects-screenshots/nikunj/project-helpdesk.png",
    screenshots: ["project-helpdesk.png"],
    live: "https://github.com/kirito1087/northwind-helpdesk-agent",
    github: "https://github.com/kirito1087/northwind-helpdesk-agent",
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.langgraph, PROJECT_SKILLS.python, PROJECT_SKILLS.postgres],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            An HR and IT helpdesk agent: answers from seven policy documents with a citation on every claim, looks up your own records and raises tickets through an MCP server on Postgres, and blocks prompt injection before the model sees it. 130+ tests, 10/10 on the graded question set. Python, LangGraph, FastAPI.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nikunj/project-helpdesk.png`]} />
        </div>
      );
    },
  },
  {
    id: "signlang",
    category: "Computer Vision",
    title: "Sign Language Translator",
    src: "/assets/projects-screenshots/nikunj/project-signlang.png",
    screenshots: ["project-signlang.png"],
    live: "https://github.com/kirito1087/sign_language_translator",
    github: "https://github.com/kirito1087/sign_language_translator",
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.python],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Webcam ASL alphabet recognition: MediaPipe turns each frame into 63 hand landmarks, a scikit-learn SVM classifies them, and three scripts cover dataset prep, training and live detection. Python, OpenCV.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nikunj/project-signlang.png`]} />
        </div>
      );
    },
  },
  {
    id: "handtracker",
    category: "Computer Vision & 3D",
    title: "Virtual Hand Tracker",
    src: "/assets/projects-screenshots/nikunj/project-handtracker.png",
    screenshots: ["project-handtracker.png"],
    live: "https://handtracker1087.netlify.app/",
    github: "https://github.com/kirito1087/hand-tracker",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.three],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Draw, move, rotate and scale neon strokes with hand gestures, then walk two Three.js scenes, all in the browser. JavaScript, MediaPipe Hands, Three.js.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nikunj/project-handtracker.png`]} />
        </div>
      );
    },
  },
  {
    id: "fer",
    category: "AI/ML",
    title: "Facial Emotion Recognition",
    src: "/assets/projects-screenshots/nikunj/project-fer.png",
    screenshots: ["project-fer.png"],
    live: "https://facial-emotion-recognition10.netlify.app/",
    github: "https://github.com/kirito1087/facial-emotion-recognition",
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Seven emotions from a live webcam, classified in the browser with face-api.js. No server, no upload, no install. JavaScript.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nikunj/project-fer.png`]} />
        </div>
      );
    },
  },
  {
    id: "videochat",
    category: "WebRTC",
    title: "Video Chat Pro",
    src: "/assets/projects-screenshots/nikunj/project-videochat.png",
    screenshots: ["project-videochat.png"],
    live: "https://github.com/kirito1087/videochat-pro",
    github: "https://github.com/kirito1087/videochat-pro",
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            One-to-one video calls over WebRTC with a room code, plus screen sharing, mute and camera controls. PeerJS handles signalling, so there is no media server. JavaScript.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/nikunj/project-videochat.png`]} />
        </div>
      );
    },
  },
];
export default projects;
