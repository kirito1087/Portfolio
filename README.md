# Portfolio

My personal site: [nikunj-portfolio10.netlify.app](https://nikunj-portfolio10.netlify.app/)

A space-themed portfolio: a 3D keyboard for the tech stack, project cards, an experience timeline, a printable resume at `/resume`, and a contact form that emails me.

## Stack

| Layer | What it uses |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS, shadcn/ui, Aceternity UI |
| Motion | GSAP, Framer Motion, Lenis smooth scroll |
| 3D | Spline runtime (hero keyboard, background) |
| Email | Resend, from the `/api/send` route handler |
| Hosting | Netlify, deployed from `main` |

## Run it locally

```bash
git clone https://github.com/kirito1087/Portfolio.git
cd Portfolio
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Node 18 or newer. The contact form needs `RESEND_API_KEY` in `.env.local` (see `.env.example`); everything else runs without keys.

## What I changed from the template

- Wrote my own hero, experience and project copy, with my screenshots and repo links.
- Rebuilt the skills section around what I actually use (Python, PostgreSQL, LangGraph, MediaPipe, WebRTC) and the grid under the 3D keyboard.
- Added a printable resume page at `/resume`.
- Added the Northwind HR/IT helpdesk agent as the lead project.
- Replaced the template's placeholder preview images, share image and contact copy with my own.
- Removed the template's blog stub and its `/projects` page; that route now redirects to the projects section.

## Credit

Started from [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio), an open-source Next.js portfolio template. Thanks to its author for the design foundation.
