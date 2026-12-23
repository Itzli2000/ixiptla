# Changelog

## [4.1.1] - 2026-12-23

### CI

- publish the tag and release when a new version reaches main (3c019fe)

### Documentation

- fix release-cli base branch in the release flow (97f2d31)


## [4.1.0] - 2026-11-29

### Chores

- **vercel**: deploy only main and develop (35b96f7)
- remove Vitrina compat layer, dead components and museum claims in titles (425ff07)
- **deps**: remove unused @codigo-obsidiana/design-tokens (acce5f6)
- replace prepare-release script with global release-cli (9135868)
- add origin notice and audit site honesty and curatorial data (0069333)

### Bug Fixes

- **nav**: give the transparent home nav the page background once the page scrolls (e1edab2)
- **nav**: restore the hummingbird logo in the header and drawer (0404705)
- QA findings (WebGL fallback, 404 language, hreflang, noindex, GSAP, a11y) (3137914)
- make every text say replica, never imply original pieces (81a1d76)
- **home**: light the stage piece instead of fading it from transparent (7adca4a)
- add color-scheme meta to root redirect page to avoid a white flash on dark systems (f3021a7)
- follow the system theme, accessible mobile drawer and touch targets (537f585)
- self-host fonts, replace icon font, fix scroll motion and global a11y (2e54315)
- **3d**: scope viewer keys, render on demand and drop i18n from the island (404ce55)
- **collection**: correct filter labels, results count and empty-state reset (c7b731f)
- let root redirect detect browser language before falling back to /es (e544751)

### Features

- **images**: render the four 3D pieces as consistent stage cut-outs (80939e4)
- redesign the artifact page and 3D experience in the Vitrina style (f462f9e)
- redesign About, Contact and 404 pages for Vitrina (9552f13)
- **home**: redesign the home as a Vitrina stage and shelf (c9b7ae0)
- redesign the collection page as a Vitrina wall of plates (3867ecb)
- lay the Vitrina foundation (tokens, type, theme, shell) (d0788d9)
- **contact**: send contact form through Web3Forms (4eb202b)
- filter collection by ?culture&#x3D; param and restore culture links (94aa11d)

### Documentation

- keep the Ixiptla hummingbird logo in the Vitrina navigation spec (96f37f2)
- list technical follow-ups for the Vitrina redesign (54a94ca)
- correct primary button contrast in Vitrina spec (396ce00)
- add Vitrina visual direction spec and mockup for the redesign (e21c0ae)
- document release management flow with release-cli (ed4c6c5)

### Performance

- **models**: compress glb models with meshopt and webp textures (117fa16)
- **home**: load the 3D demo only on click (68697ed)


## [4.0.0] - 2026-03-22

### Bug Fixes

- apply theme to new document before Astro view transition swap to prevent FOUC (7545ddd)
- prevent theme FOUC by setting data-theme in head before paint (d795130)
- stack featured collections header on mobile to prevent horizontal overflow (f609a44)
- remove IXP watermark from contact form that caused horizontal overflow (35a7692)
- prevent horizontal overflow on mobile devices (f479d1b)
- responsive improvements for mobile (375px) and tablet (768px) (afce9e3)
- remove language switcher from mobile sidebar - stays in top nav only (fc03ec4)
- theme toggle - use class selector for multiple instances, remove duplicate from sidebar (15bfe3e)
- rewrite ThemeSwitcher as button with direct click handler (e8f3aea)
- remove design-tokens package import and fix theme switcher (5e5f1b7)
- simplify ThemeSwitcher to prevent listener conflicts with DaisyUI (87bcee5)
- migrate legacy theme name ixpitla-dark to ixpitla in localStorage (ccc8008)
- make culture cards clickable, restore SVG logo, remove dead modal (bdc1cde)
- resolve TypeScript type errors in CollectionPageAstro URL props (1eacf33)
- remove unnecessary padding from collection section (0e6e874)
- replace all hardcoded text with i18n translations (a35d834)

### Features

- implement light mode variant with theme toggle (0bd35e8)
- add artifact images to featured culture cards (94703e4)
- complete Obsidian Codex visual rebrand - dark theme, new typography, restructured layouts (24279e3)
- Enhance UI components with scroll animations and new footer layout (6e75de3)

### Chores

- remove remaining dead code - types, data exports, unused file (f034085)
- remove dead code from pre-rebrand components (845cee3)
### 3.1.0 (2026-03-07)

##### New Features

*  Enhance UI components with scroll animations and new footer layout (6e75de34)

## 3.0.0 (2026-02-23)

##### New Features

* **data:**  add Mixteca civilization cultural information to i18n files (b2f84020)

##### Refactors

* **layout:**  refine structuredData type definition (b30bb455)
* **i18n:**  implement unified dynamic routing and page structure (ec43ec6d)

### 2.2.0 (2026-02-22)

##### Build System / Dependencies

*  remove @astrojs/mdx dependency (d6b2c1c5)
*  update dependencies (6be196cf)

##### New Features

*  improve SEO and accessibility with skip link, breadcrumb schema, and enhanced meta tags (ac34d5ba)
*  implement comprehensive i18n for static content and enhance 3D model error handling with new fallbacks. (e99ded9a)

##### Refactors

* **i18n:**  internationalize cultural context and UI texts, and update event listeners to astro:page-load (9b9f7766)
*  centralize type definitions and remove unused tailwind config (5d0ecbad)

##### Code Style Changes

* **layout:**  apply consistent formatting and add padding to ExperienceLayout (234a8b84)

### 2.1.0 (2026-02-22)

##### New Features

* **seo:**  implement language-specific Open Graph images and update Astro dependencies. (d4fd3e1e)

## 2.0.0 (2025-07-19)

##### New Features

* **Home:**  add new sections for enhanced user experience (75a16045)
* **Collection:**  introduce new collection components and enhance structure (c7fe485c)
* **Artifact:**  add new artifact components for enhanced display and navigation (10121887)
* **Contact:**  implement contact page components and data structure (9f0c6039)

##### Refactors

* **ModelError:**  enhance error handling with new error types (2dac5f4e)
* **Home:**
  *  replace SVG icons with Astro Icon components (5371d2b9)
  *  enhance translation handling across multiple components (7a61555b)

### 1.14.0 (2025-06-28)

##### Chores

* **dependencies:**  update package versions and remove unused build configurations (5143e2b0)

##### Documentation Changes

*  add CLAUDE.md and astro_best_practices.md for project guidelines (a3a4d021)

##### New Features

* **Documentation:**  add UX/UI analysis report for Ixiptla Museum application (e2e61970)
* **Performance:**  enhance build configuration and introduce device detection (2aabd1be)
* **Code Analysis:**  add comprehensive code analysis documentation and implementation checklist (591559e9)
* **Error Handling:**  implement ErrorBoundary and ModelError components (31fd22b8)

##### Refactors

* **ErrorBoundary:**  enhance translation handling and component structure (1d2aced1)
* **Error Handling:**  improve type safety and error message handling (503672b3)

### 1.13.0 (2025-06-21)

##### Refactors

* **Hero3DInteractive:**  improve responsiveness and animation logic (67491a30)

### 1.12.0 (2025-06-21)

##### New Features

* **Hero3DInteractive:**  add interactive 3D hero section with scroll animations (dd5f4708)

### 1.11.0 (2025-06-15)

##### New Features

* **Hero:**
  *  adjust logo mask background and implement responsive mask size (939acf36)
  *  integrate GSAP for scroll-triggered animations and update hero section layout (3df189bf)

##### Refactors

* **ArtifactCard:**  update transition name to use artifact slug (822efdd6)
* **Hero:**  adjust scroll-trigger end position and animation durations (95fc421c)

### 1.10.0 (2025-06-15)

##### Refactors

* **README, i18n, constants:**  update terminology for archaeological replicas (dae6b26a)

#### 1.9.1 (2025-06-14)

##### Bug Fixes

* **content:**  update title from "Copa Colibrí" to "Hummingbird Cup" in hummingbird-cup.mdx (96fd5cdc)

##### Refactors

* **ArtifactCard:**  update transition name formatting for artifact titles (440c4667)

### 1.9.0 (2025-06-10)

##### New Features

* **seo:**  enhance SEO implementation across components (c32aac38)

#### 1.8.1 (2025-06-08)

##### New Features

* **collection:**  implement CollectionView component for artifact display (0fbe84d9)

### 1.8.0 (2025-06-07)

##### Documentation Changes

* **README:**  add DeepWiki badge for enhanced visibility (0aa49f2e)

### 1.7.0 (2025-06-01)

##### Chores

* **Project:**  add .npmrc and .yarnrc.yml for package management (5db276fc)

##### Refactors

* **styles:**  update CSS variables for design tokens integration (517f16e3)

### 1.6.0 (2025-05-31)

##### New Features

* **icons:**  add @iconify-json/mdi dependency and integrate icon component (bcf51536)
* **artifacts:**  migrate artifact data to markdown files and update collection logic (3f3aaf2d)
* **assets:**  integrate astro-icon and update image references (68a490a5)
* **styles:**  add theme transition properties for smoother theme changes (6612b27b)
* **ThemeSwitcher:**  add theme switcher component and integrate into navigation (d1b62035)

##### Refactors

* **icons:**  replace SVG icons with Icon component for consistency (7c8635e3)
* **Collection:**  limit displayed artifacts and enhance button styling (a7c74149)
* **ArtifactCard:**
  *  improve image handling for better responsiveness (343ec1cb)
  *  enhance card styling and structure (04979328)
* **Hero:**  update image dimensions for improved responsiveness (b2aeaa17)
* **collection:**  enhance image handling in artifact cards (90fb6aee)
* **ThemeSwitcher:**
  *  improve theme initialization and event handling (3b4a9194)
  *  enhance theme initialization and listener setup (c2f87ad0)
* **i18n:**  replace hardcoded language types with Language type (9e37bb5d)

### 1.5.0 (2025-05-26)

##### Refactors

* **SEO:**  update canonical and image URL construction for collection pages (4cb60b33)

### 1.4.0 (2025-05-26)

##### New Features

* **images:**  add new image assets for collection and update layout references (2375b9bc)

#### 1.3.1 (2025-05-25)

##### New Features

* **Layout:**  add Open Graph and Twitter image support (b3012d7a)

### 1.3.0 (2025-05-24)

##### Chores

* **dependencies:**  update package versions and improve dependency management (f3928bad)

##### New Features

* **sitemap:**  integrate sitemap functionality and update robots.txt (0801439b)
* **Collection:**
  *  integrate MDX support and enhance artifact data management (5959ce63)
  *  add transition effect for artifact cards in English and Spanish pages (7d3fda5d)
* **architecture:**  establish comprehensive project architecture and development standards (4d89ae5a)

##### Bug Fixes

* **styles:**  correct import order for Tailwind CSS (5a4fdd24)

##### Refactors

* **Collection:**  simplify artifact description and location handling (ab59f5ea)
* **Navigation:**  adjust layout and styling for improved responsiveness (2fdf09d4)
* **HummingbirdIsland:**  remove HummingbirdIsland component and associated GLTF model (7570d861)
* **Button:**  remove Button component and replace with anchor tags in Collection and 404 pages (ce928fb4)
* **ui:**  integrate daisyUI and enhance component styling (c82311c4)

### 1.2.0 (2025-05-17)

##### New Features

* **Contact:**  add contact section with multilingual support and layout (80a88747)

##### Refactors

* **Experience:**  update styling for buttons and improve multilingual support (ff2f9700)
* **ArtifactCard:**  improve layout responsiveness and update cultural references (b7cdb379)

### 1.1.0 (2025-05-17)

##### Documentation Changes

* **README:**  update project description and enhance structure with new technologies (2fa265aa)

##### Refactors

* **Scene3D:**  remove unused Environment component to optimize rendering (2530ca7c)
* **ArtifactCard:**  enhance image transition and improve layout responsiveness (cbb75cac)

## 1.0.0 (2025-05-17)

##### Chores

*  update image assets in the collection (3231a0c2)
*  update 3D model assets in the public directory (625751d3)
*  update Tailwind CSS and related dependencies to version 4.1.7 (fc097f0b)

##### New Features

*  add new artifact image and details for Monkey Figure (eea209af)
*  expand 3D model support and enhance artifact details (9f523c61)
*  introduce model mapping and retrieval for artifacts in collection pages (98bc95fb)

##### Refactors

*  improve layout and styling of collection pages for better user experience (0be394e0)
*  enhance ArtifactCard component and improve collection page UI (2d92ff84)
*  update cultural references and enhance UI components in collection pages (3a3d1ae6)
*  clean up comments and improve code clarity in layout and 3D components (f83a6437)
*  enhance SEO metadata handling and type safety in layout components (2f24046d)
*  enhance accessibility and semantic structure in components (625fe147)
*  enhance slug handling and type safety in collection pages (d4123aee)
*  update artifact IDs and slugs for consistency in collection data (37fc5177)
*  optimize imports and enhance type definitions in ArtifactCard and Collection components (27922931)
*  restructure components and enhance TypeScript configuration for improved maintainability and performance (40b7af1f)

### 0.3.0 (2025-05-11)

##### Chores

* **release:**  simplify changelog generation command by removing unnecessary flags (5a22551a)

##### New Features

* **3D Experience:**  add new 3D model for Yax Pasaj Chan Yopaat and update collection data (8a85f28f)

##### Refactors

* **Hero Component:**
  *  enhance iOS adaptation logic and improve layout handling for better responsiveness (8c413e32)
  *  streamline iOS detection and improve conditional rendering for better device adaptation (505720ec)

### 0.2.0 (2025-05-10)

##### New Features

* **3D Experience:**
  *  add new 3D model for Seated Figure and refactor Scene3D to support dynamic model loading (42f2e705)
  *  integrate Hummingbird model with interactive scene and enhance UI for 3D exploration (92db49b7)
* **i18n:**  implement browser language detection and enhance URL redirection for supported languages (6340dd5e)
* **Hero Component:**  enhance layout and styling; integrate logo and improve responsiveness (698a345d)
* **Collection:**  add new artifact images and update artifact details in collection.ts (8e59ea5e)

##### Code Style Changes

* **Hero Component:**
  *  refine responsive scaling and add iOS-specific styles for enhanced visual consistency (036b5ddb)
  *  enhance responsive scaling and animation effects for improved visual performance (8d5a4eea)
  *  adjust layout dimensions and color scheme for improved aesthetics and responsiveness (eaa9b203)

### 0.1.0 (2025-05-03)

##### New Features

* **404:**  add 404 page and link to artifact card component (73312797)
* **Release Preparation:**  add script for automated release process and update package.json with new scripts and dependencies (1e5a4633)
* **Layout:**
  *  update layout components to include dynamic titles and descriptions based on language (a16ce6f1)
  *  enhance layout with dynamic metadata and Open Graph support (261b3ad8)
* **Artifact card:**  add image transitions (fe671e9c)
* **Pieces:**  add translations (9d51732b)
* **Home:**
  *  complete version 1 for home page (a9c7be1b)
  *  create hero section (f0c176ae)
* **Collection:**  add featured collection and collection view (05883e1b)
* **Project:**  add collection page (6dbb63bc)
* **Theme:**  configure custom theme variables (1cd909dd)
* **Internationalization:**  configure i18n capabilities (e891b7c8)
* **App:**  add iso logo and update app name (91f5e7ef)

##### Bug Fixes

* **Project:**
  *  add missing titles and descriptions for layout (c4ab9615)
  *  rename to Ixiptla (854b4ca6)
* **Images:**  updated logo with correct name (a5b3f669)

