# dhokiyamansi.github.io

Portfolio of **Mansi Dhokiya**, Full Stack Developer. Built with Next.js (App Router, static export), TypeScript and Tailwind CSS, and deployed to GitHub Pages by GitHub Actions.

Live at **https://dhokiyamansi.github.io**

- `/`: home (about, experience, work, how I work, skills, contact)
- `/hrms/`: HRMS & payroll case study

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Requires Node 20.9 or newer.

## Structure
- `content/site.ts`: all site text
- `app/hrms/page.tsx`: the HRMS case study
- Resume: hosted on Google Drive, linked from `profile.resume` in `content/site.ts` (`/resume/` redirects to it)

Every push to `main` rebuilds and redeploys the site through `.github/workflows/deploy.yml`.
