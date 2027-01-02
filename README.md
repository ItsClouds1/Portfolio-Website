# Portfolio Website

A personal portfolio website built with [Astro](https://astro.build). It is in early development.

## Requirements

- [Node.js](https://nodejs.org), using the version in `.nvmrc`
- [Git](https://git-scm.com)

## Setup

```sh
git clone https://github.com/ItsClouds1/Portfolio-Website.git
cd Portfolio-Website
npm install
npm run dev
```

Then open http://localhost:4321.

The Astro dev toolbar is turned off in `astro.config.mjs`. To use it, set `devToolbar.enabled` to `true`.

## Other commands

- `npm run check` checks the types in every file.
- `npm run build` builds the site into `dist/`.
- `npm run preview` serves the built site at the same address. Stop the development server first.

## Branches

- `main` holds reviewed versions only. Each version is tagged, for example `v0.0`.
- `dev` is where development happens. It is merged into `main` once a version has been reviewed.

Progress and the reasoning behind each decision are recorded in [worklog.md](worklog.md).
