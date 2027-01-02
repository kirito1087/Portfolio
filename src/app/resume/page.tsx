"use client";
import { config } from "@/data/config";
import projects from "@/data/projects";
import { EXPERIENCE } from "@/data/constants";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-neutral-100 py-10 px-4 print:py-0 print:px-0 print:bg-white flex justify-center">
      <div className="w-full max-w-[850px] bg-white text-black shadow-2xl print:shadow-none p-10 md:p-16 print:p-0">
        <header className="border-b-2 border-slate-800 pb-4 mb-6">
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-slate-800">{config.author}</h1>
          <div className="flex flex-wrap gap-2 mt-4 text-sm font-semibold text-slate-700 items-center">
            <span>Pune, Maharashtra, India</span>
            <span className="text-slate-400">|</span>
            <span>9871048032</span>
            <span className="text-slate-400">|</span>
            <a href={`mailto:${config.email}`} className="hover:text-blue-600">
              {config.email}
            </a>
            <span className="text-slate-400">|</span>
            <a href={config.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-600">LinkedIn</a>
            <span className="text-slate-400">|</span>
            <a href={config.social.github} target="_blank" rel="noreferrer" className="hover:text-blue-600">GitHub</a>
            <span className="text-slate-400">|</span>
            <a href={config.site} target="_blank" rel="noreferrer" className="hover:text-blue-600">Portfolio</a>
          </div>
        </header>

        <section className="mb-8 block">
          <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Summary</h2>
          <p className="text-slate-700 leading-relaxed font-medium">
            Second-year Computer Science and AI student in Pune. I build AI agents in Python and browser apps in JavaScript, and I care about the parts that are easy to get wrong: an answer that cites its source, a guard that blocks a bad instruction, a page that runs without an install. Looking for a paid part-time or remote internship.
          </p>
        </section>

        <section className="mb-8 block break-inside-avoid">
          <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Experience & Education</h2>
          <div className="flex flex-col gap-6">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className="flex flex-col break-inside-avoid">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-xl font-bold text-slate-800">{exp.title}</h3>
                  <span className="text-slate-600 font-medium whitespace-nowrap">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="text-lg text-slate-700 font-semibold mb-2">{exp.company}</div>
                <ul className="list-disc list-outside ml-5 text-slate-700 space-y-1">
                  {exp.description.map((desc, j) => (
                    <li key={j}>{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8 block">
          <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Selected Projects</h2>
          <div className="flex flex-col gap-6">
            {projects.slice(0, 5).map((project, i) => {
              const summaries: Record<string, string> = {
                "northwind": "HR and IT helpdesk agent: answers from seven policy documents with a citation on every claim, looks up records and raises tickets through an MCP server on Postgres, and blocks prompt injection before the model sees it. Python, LangGraph, FastAPI. 130+ tests, 10/10 on the graded question set.",
                "signlang": "Webcam ASL alphabet recognition: MediaPipe turns each frame into 63 hand landmarks, a scikit-learn SVM classifies them, and three scripts cover dataset prep, training and live detection. Python, OpenCV.",
                "handtracker": "Draw, move, rotate and scale neon strokes with hand gestures, then walk two Three.js scenes, all in the browser. JavaScript, MediaPipe Hands, Three.js.",
                "fer": "Seven emotions from a live webcam, classified in the browser with face-api.js. No server, no upload, no install. JavaScript.",
                "videochat": "One-to-one video calls over WebRTC with a room code, plus screen sharing, mute and camera controls. PeerJS handles signalling, so there is no media server. JavaScript."
              };
              return (
              <div key={i} className="flex flex-col break-inside-avoid">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                    {project.title}
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline font-normal print:hidden">Live Link</a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline font-normal print:hidden">GitHub Repo</a>}
                  </h3>
                </div>
                <p className="text-slate-600 italic mb-2 text-sm">Tech Stack: {[...project.skills.frontend, ...project.skills.backend].map((s: any) => s.title).join(", ")}</p>
                <div className="text-slate-700 print:text-sm prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 text-justify">
                  {summaries[project.id] || "A full stack web application developed as a portfolio showcase."}
                </div>
              </div>
            )})}
          </div>
        </section>

        <section className="mb-8 block break-inside-avoid">
          <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Open Source</h2>
          <p className="text-slate-700 leading-relaxed">
            Two fixes merged upstream, and a third open for review:{" "}
            <a href="https://github.com/frankie567/httpx-ws" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">httpx-ws</a>{" "}
            now closes its transport when a WebSocket handshake fails or is cancelled, so the client no longer hangs (
            <a href="https://github.com/frankie567/httpx-ws/pull/178" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">#178</a>
            ); in LangChain&apos;s{" "}
            <a href="https://github.com/langchain-ai/docs" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">docs repository</a>
            , the store search page documents its <span className="italic">score</span> field (
            <a href="https://github.com/langchain-ai/docs/pull/9211" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">#9211</a>
            ) and a fix is open for review on the interrupts page, which should note that resuming an interrupted graph needs a durable checkpoint (
            <a href="https://github.com/langchain-ai/docs/pull/9215" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">#9215</a>
            ).
          </p>
        </section>

        <section className="block break-inside-avoid">
          <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3">
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Languages</h3>
              <p className="text-slate-700 leading-tight">Java, Python, JavaScript, TypeScript, SQL, HTML, CSS</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 mb-2">AI & Backend</h3>
              <p className="text-slate-700 leading-tight">LangGraph, MCP, FastAPI, pytest, scikit-learn, MediaPipe, OpenCV, NumPy, Node.js, Express, PostgreSQL, MongoDB</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Tools</h3>
              <p className="text-slate-700 leading-tight">Git, GitHub Actions, Netlify, VS Code, Gemini API</p>
            </div>
          </div>
        </section>

        <div className="mt-12 text-center print:hidden">
          <button onClick={() => window.print()} className="px-6 py-3 bg-slate-800 text-white rounded-lg font-bold hover:bg-slate-700 transition shadow-lg flex items-center gap-2 mx-auto cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Save as PDF / Print
          </button>
        </div>
      </div>
    </div>
  );
}
