import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiTailwindcss, SiPython,
  SiPostgresql, SiMongodb, SiGithub, SiThreedotjs
} from "react-icons/si";
import { FaCode, FaDatabase, FaRobot, FaServer, FaLaptopCode, FaNodeJs, FaDesktop, FaJava } from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    icon: <FaCode size={24} className="text-black dark:text-white" />,
    skills: [
      { name: "Python", icon: <SiPython color="#3776AB" size={16} /> },
      { name: "Java", icon: <FaJava color="#5382a1" size={16} /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" size={16} /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" size={16} /> },
      { name: "SQL", icon: <FaDatabase size={16} /> },
      { name: "HTML5", icon: <SiHtml5 color="#E34F26" size={16} /> },
      { name: "CSS3", icon: <SiCss3 color="#1572B6" size={16} /> },
    ]
  },
  {
    title: "AI & agents",
    icon: <FaRobot size={24} className="text-black dark:text-white" />,
    skills: [
      { name: "LangGraph", icon: <FaRobot color="#1C3C3C" size={16} /> },
      { name: "MCP", icon: <FaServer size={16} /> },
      { name: "FastAPI", icon: <FaServer size={16} /> },
      { name: "pytest", icon: <FaCode size={16} /> },
      { name: "scikit-learn", icon: <FaRobot color="#F7931E" size={16} /> },
      { name: "MediaPipe", icon: <FaRobot color="#009688" size={16} /> },
      { name: "OpenCV", icon: <FaCode color="#5C3EE8" size={16} /> },
      { name: "NumPy", icon: <FaCode color="#013243" size={16} /> },
      { name: "Gemini API", icon: <FaRobot color="#4285F4" size={16} /> },
    ]
  },
  {
    title: "Web & data",
    icon: <FaLaptopCode size={24} className="text-black dark:text-white" />,
    skills: [
      { name: "Node.js / Express", icon: <FaNodeJs color="#339933" size={16} /> },
      { name: "React / Next.js", icon: <SiReact color="#61DAFB" size={16} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#06B6D4" size={16} /> },
      { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" size={16} /> },
      { name: "MongoDB", icon: <SiMongodb color="#47A248" size={16} /> },
      { name: "Three.js", icon: <SiThreedotjs color="#000000" size={16} /> },
      { name: "WebRTC", icon: <FaDesktop size={16} /> },
      { name: "Git / GitHub Actions", icon: <SiGithub size={16} /> },
    ]
  }
];

const SkillsSection = () => {
  return (
    <>
      <SectionWrapper id="skills" className="w-full h-screen md:h-[120dvh] pointer-events-none flex flex-col justify-start">
        <SectionHeader id='skills' title="Tech Stack" desc="(hint: press a key)" />
      </SectionWrapper>
      
      {/* Explicit Grid Section directly below */}
      <section className="w-full max-w-7xl mx-auto px-4 py-20 z-[99] relative pointer-events-auto mt-[-50vh] md:mt-[-80vh] mb-[20vh]">
         {/* Using negative margin to pull the grid up over the empty space of the 3D canvas so users scrolling don't experience dead space */}
         <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800 dark:text-white tracking-widest uppercase">
           Skills & Expertise
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
           {skillCategories.map((category, i) => (
             <div key={i} className="flex flex-col bg-zinc-100/40 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-2xl transition hover:border-black/20 dark:hover:border-white/20">
               <div className="flex items-center gap-4 mb-8">
                 <div className="p-3 bg-black/5 dark:bg-white/5 rounded-xl border border-black/10 dark:border-white/10">
                   {category.icon}
                 </div>
                 <h3 className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-white">
                   {category.title}
                 </h3>
               </div>
               
               <div className="flex flex-wrap gap-3">
                 {category.skills.map((skill, j) => (
                   <div key={j} className="flex items-center gap-2 bg-white border border-black/5 dark:bg-white/5 dark:border-white/5 rounded-xl px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10 transition cursor-default">
                     <span className="text-slate-700 dark:text-gray-200">
                       {skill.icon}
                     </span>
                     <span className="text-sm md:text-md text-slate-700 dark:text-gray-200 font-medium tracking-wide">
                       {skill.name}
                     </span>
                   </div>
                 ))}
               </div>
             </div>
           ))}
         </div>
      </section>
    </>
  );
};

export default SkillsSection;
