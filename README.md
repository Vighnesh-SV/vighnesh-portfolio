# Vighnesh — Personal Portfolio

A carefully selected portfolio for Suthapalli Venkat Vighnesh, a Computer Science undergraduate at SRM University AP specializing in Cloud Computing. Built with React and Vite, with a scheduled metadata sync for selected public GitHub projects.

## Local setup

Requirements: Node.js 22.12 or newer.

```sh
npm install
npm run sync:projects
npm run dev
```

The portfolio works if the metadata file is unavailable; project descriptions, technologies and links come from the checked-in configuration. For local syncs, set `GITHUB_TOKEN` to a GitHub token with public repository read access to avoid the unauthenticated API rate limit. The token is used only by the Node script and is never included in frontend code or generated data. With GitHub CLI authenticated, PowerShell can use:

```powershell
$env:GITHUB_TOKEN = gh auth token
npm run sync:projects
Remove-Item Env:\GITHUB_TOKEN
```

## Selected projects

Curate the portfolio in `src/data/projects.json`. Each entry includes its project number, category, concise description, technologies, repository name and optional live demo URL. The current collection features SecurityPolicyAI, FinSense, Enhanced APT-Hunter and Superscalar Simulator. Keep descriptions aligned with the public repository and its implemented scope.

Other public repositories are not automatically showcased. Private repositories are not eligible for project cards or public metadata sync.

## Selected-project metadata sync

`scripts/sync-projects.mjs` reads only the repository names in `src/data/projects.json`, then retrieves their public GitHub metadata, README excerpts, stars, topics and last-update dates. It writes `src/data/generated-projects.json` and `public/data/generated-projects.json`. The static site needs no GitHub token to display project cards; the generated data only supplies small metadata details. Failed API requests or an empty project configuration stop before replacing the last generated files.

GitHub Actions runs the sync every six hours and supports manual `workflow_dispatch`. To run it manually, open **Actions → Sync selected GitHub project metadata → Run workflow**. The workflow uses its built-in `GITHUB_TOKEN`, has `contents: write` for committing generated metadata, and commits only when that metadata changes.

## Deployment to Vercel

Import the project into Vercel and use the default Vite settings (`npm run build`, output directory `dist`). Generated selected-project metadata is included in the production build. Connect Vercel to the same GitHub repository with Git deployments enabled to publish metadata updates after the sync workflow commits. Site visitors do not need GitHub authentication.

## Personal details

Edit `src/data/profile.js` for contact and academic information. Contact and social URLs were taken from the hyperlinks embedded in the supplied resume PDF. The downloadable resume is `public/resume.pdf`.

## Commands

- `npm run dev` — local development server
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run sync:projects` — refresh metadata for the selected repositories
