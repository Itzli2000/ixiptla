![Ixiptla Logo](src/assets/icons/logo.svg)

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/Itzli2000/ixiptla)

# 🏺 Ixiptla - Mesoamerican Archaeological Replicas Collection

*A modern, responsive web application showcasing a curated collection of Mesoamerican art.*

A modern web application showcasing a curated collection of handcrafted archaeological replicas. Built with Astro.js and React, this platform combines performance with stunning visual presentation to bring ancient replicas to life in the digital age.


## 🎯 About

Ixiptla is designed to present our collection of meticulously crafted archaeological reproductions. Each piece in our gallery comes with detailed information about its historical context, crafting process, and cultural significance.

## ✨ Features

- 🖼️ Responsive gallery of archaeological replicas
- 📱 Mobile-first design approach
- 🚀 Lightning-fast performance with Astro.js
- 📖 Detailed information for each replica
- 🎨 Beautiful, user-friendly interface
- 🌐 Internationalization support
- 🎮 Interactive 3D model viewing with Three.js
- 🎯 TypeScript for enhanced development experience

## 🚀 Project Structure

```text
/
├── public/
│   └── images/
│       └── logo.svg
├── src/
│   ├── assets/         # Static assets
│   ├── components/     # React and Astro components
│   ├── data/          # Data files and content
│   ├── i18n/          # Internationalization files
│   ├── layouts/       # Page layouts
│   ├── pages/         # Astro pages
│   ├── styles/        # Global styles
│   ├── types/         # TypeScript type definitions
│   └── utils/         # Utility functions
├── astro.config.mjs   # Astro configuration
├── tsconfig.json     # TypeScript configuration
└── package.json      # Project dependencies
```

## 🛠️ Tech Stack

- [Astro](https://astro.build) - Static Site Generator
- [React](https://reactjs.org) - UI Library
- [Three.js](https://threejs.org) - 3D Graphics Library
- [TypeScript](https://www.typescriptlang.org) - Type Safety
- [TailwindCSS](https://tailwindcss.com) - Utility-first CSS Framework
- [i18n](https://www.i18next.com) - Internationalization

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `yarn install`           | Installs dependencies                            |
| `yarn dev`               | Starts local dev server at `localhost:4321`      |
| `yarn build`             | Build your production site to `./dist/`          |
| `yarn preview`           | Preview your build locally, before deploying     |

### Releases

Releases use the globally installed `release-cli` (dry run by default; `-x` executes):

```bash
release-cli release --type minor --issue-id IXIPTLA-<n> --base-branch <branch> -x
```

When the release PR reaches `main`, a workflow creates the tag and the GitHub release.

## 📝 License

The site's code and digital 3D models are by Ariel Molina. Ixiptla is a non-commercial educational project: the models were digitized from replicas acquired from INAH, and the original pieces are part of the cultural heritage of their country of origin (for Mexican pieces, the Nation's heritage under INAH's custody).

## 🤝 Contact

For inquiries about our archaeological replicas or this website, please reach out to us through [our contact page](#).

---

Built with 💜 and crafted with attention to historical detail.
