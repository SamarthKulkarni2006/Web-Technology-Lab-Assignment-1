# Web-Technology-Lab-Assignment-1
Website for Web Technology Lab Assignment 1.

## Run the site

Install dependencies with `npm install`, then start the development server using `npm run dev`.
Vite prints a local URL. Open that URL and use the navigation links to visit the home, resume, and bio-data pages.

The resume and bio-data pages use React, TypeScript, Tailwind CSS, and Framer Motion. The reusable scroll component lives in `components/ui/container-scroll-animation.tsx`, the shadcn UI component directory configured in `components.json`.

To add more shadcn components, initialize or update the CLI configuration with `npx shadcn@latest init` and choose `@/components/ui` as the UI component alias. Keeping reusable UI components in this directory makes shadcn CLI additions and imports consistent.
