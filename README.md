# my-portfolio

Personal **3D Developer Portfolio** built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, Tailwind CSS, and Lucide React.

Inspired by a dark neon isometric desk aesthetic — charcoal surfaces, purple/cyan emissive accents, and soft contact shadows.

## Stack

- React + TypeScript + Vite
- Three.js / `@react-three/fiber` / `@react-three/drei`
- GSAP (+ ScrollTrigger)
- Tailwind CSS v4
- Lucide React

## Project structure

```text
src/
  components/
    canvas/      # R3F 3D scene (desk workspace)
    sections/    # Page sections
    ui/          # Navbar, Footer
  constants/     # Content & navigation data
  hooks/
  assets/
```

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run oxlint               |

## Notes

- Content lives in `src/constants/index.ts` — update name, experience, projects, and contact links there.
- Deployment and custom domain are intentionally not configured yet.
