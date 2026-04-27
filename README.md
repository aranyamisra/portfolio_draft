# AranyaOS Portfolio (React)

A beginner-friendly **portfolio website** built in **React + Vite**, designed like a desktop OS:

- **Boot screen** with loading bar
- **Desktop sidebar icons** to open sections (About, Skills, Projects, etc.)
- **macOS-style window** with traffic-light controls
- **Utility dock** (Home, Hide/Show icons, Close window, Resume, links)
- Dark theme using the **black/charcoal + mint/green** palette

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Where to edit content

- **Main content + sections**: `src/App.jsx`
  - Update your profile text, projects, experience, achievements, etc. inside `profileData`.
- **UI / theme styles**: `src/App.css`
- **Global styles**: `src/index.css`

## Add your resume PDF

1. Put your resume file at: `public/resume.pdf`
2. The dock contains a **Resume PDF** button that opens `/resume.pdf`.

## Update your links (important)

In `src/App.jsx`, replace these placeholders:

- **GitHub**: `https://github.com/`
- **LinkedIn**: `https://www.linkedin.com/`
- **Email**: `mailto:your-email@example.com`

## Deploy (quick options)

- **Vercel / Netlify**: connect the repo and use:
  - Build command: `npm run build`
  - Output directory: `dist`
- **GitHub Pages**: also possible, but you may need a `base` path in `vite.config.js`.

