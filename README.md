# haythambr.github.io

My personal portfolio: **https://haythambr.github.io**

Full-stack developer (Laravel, React, Node.js / NestJS). The site covers who I am, my experience, three portfolio projects with screenshots, skills and how to reach me.

**Built with:** React 19, TypeScript, Vite, Tailwind CSS 4 and Motion for the animations (scroll reveals, a rotating headline, a pointer spotlight, tilting screenshot galleries, counters and a self-drawing timeline). Animations respect the visitor's "reduce motion" setting.

All the text lives in `src/data.ts`, so updating the portfolio means editing one file.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

Every push to `main` builds the site and deploys it to GitHub Pages with GitHub Actions (`.github/workflows/deploy.yml`).
