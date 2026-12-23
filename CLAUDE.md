# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands are run from the root of the project:

| Command | Action |
|---------|--------|
| `yarn install` | Installs dependencies |
| `yarn dev` | Starts local development server at `localhost:4321` |
| `yarn build` | Builds production site to `./dist/` |
| `yarn preview` | Previews build locally before deployment |

### Release Management

Releases use the globally installed `release-cli` (pnpm global, `~/Library/pnpm/release-cli`; source in `factorai-libs/packages/release-cli`). The old `scripts/prepare-release.js` was removed on purpose: do not reintroduce it.

1. Feature branch → PR to `develop` (merge commit, not squash).
2. Review `develop` on its Vercel deploy (`preview.ixiptla.com`, protected; use a Vercel share link for QA).
3. With `develop` checked out and up to date, run `release-cli` as a dry run first, then the same command with `-x --ci`. The release branch is created from the current HEAD; `--base-branch` is only the PR target, so it must be `main` (`develop` would open the release PR against develop). Untracked files block the CLI: keep local-only files in `.git/info/exclude`.

   ```bash
   release-cli release --type <patch|minor|major> --issue-id IXIPTLA-<NNN> --base-branch main
   release-cli release --type <patch|minor|major> --issue-id IXIPTLA-<NNN> --base-branch main -x --ci
   ```

   It creates `release/<type>-<issueId>`, bumps `package.json`, updates `CHANGELOG.md`, commits `chore(release): ixiptla@<version>`, pushes and opens the PR to `main`.
4. Merge the release PR to `main` (merge commit). Vercel deploys production (`ixiptla.com`).
5. `.github/workflows/release.yml` creates the tag and the GitHub release `vX.Y.Z` on that merge commit, with the notes from `CHANGELOG.md`. Do not create them by hand; if its run fails, fix it before the next merge to `main`. The logic is in `codigo-obsidiana/toolkit` (`release-on-main.yml`).

Commits and PRs in this repo carry no AI attribution trailers.

## Architecture Overview

This is an **Astro.js** static site generator project showcasing Mesoamerican archaeological replicas with interactive 3D models.

### Key Technologies
- **Astro.js** - Static site generator with islands architecture
- **React** - Interactive components (3D models, animations)
- **Three.js** - 3D graphics and model rendering via `@react-three/fiber` and `@react-three/drei`
- **TypeScript** - Strict type checking with comprehensive compiler options
- **TailwindCSS** - Utility-first CSS framework
- **DaisyUI** - Component library built on Tailwind
- **GSAP** - Animation library for scroll-based interactions

### Project Structure

#### Content Management
- **Content Collections**: Defined in `src/content.config.ts` with strict schema validation
- **Bilingual Content**: English (`artifacts`) and Spanish (`artefactos`) collections in `src/content/artifacts/`
- **i18n System**: Custom internationalization with language detection in `src/i18n/utils.ts`
- **Supported Languages**: Spanish (default) and English

#### 3D Model Integration
- **3D Models**: Located in `public/images/models/` (.glb format)
- **Scene3D Component**: Main 3D rendering component at `src/components/three/Scene3D/Scene3D.tsx`
- **Model3D Component**: Individual model loader at `src/components/three/Model3D/Model3D.tsx`
- **Model3DWithErrorBoundary**: Error-resilient model wrapper with auto-retry at `src/components/three/Model3DWithErrorBoundary/`

#### Routing & Pages
- **File-based Routing**: Pages in `src/pages/` with language prefixes (`/en/`, `/es/`)
- **Dynamic Routes**: Collection items at `[slug].astro` for artifact details
- **Experience Pages**: Individual 3D model viewers at `/experience/[model].astro`

#### Component Architecture
- **Astro Components**: Server-rendered layouts and static content
- **React Islands**: Interactive components using `client:only="react"` or `client:visible` directives
- **Layout System**: Base layouts in `src/layouts/` for consistent page structure

### Development Notes

#### TypeScript Configuration
- Uses Astro's strict TypeScript config with additional strict compiler options
- Path aliases: `@/*` maps to `src/*`
- Comprehensive type definitions in `src/types/`

#### 3D Model Handling
- Models are loaded asynchronously with suspense boundaries
- Scroll-based animations using GSAP and intersection observers
- Camera controls with orbit functionality and auto-rotation
- Fixed 3D canvas with content sections layered above

#### Content Schema
Artifacts must include: `title`, `culture`, `period`, `image`, `description`, `museum`, `location`, optional `dimensions`, `material`, `technique`, and `has3DModel` boolean.

#### Styling Approach
- Utility-first with TailwindCSS
- DaisyUI components for consistent UI elements
- Responsive design with mobile-first approach
- CSS custom properties for theme system integration