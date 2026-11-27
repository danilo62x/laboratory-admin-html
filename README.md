# LabPanel: Laboratory & Diagnostics / HTML

[Leia em português](./README.pt-BR.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

An admin panel for laboratory & diagnostics in HTML and Tailwind CSS: a dashboard with the segment's KPIs and chart, a sidebar for the niche and listing pages for requests, patients, exams and samples, with realistic mock data, dark mode and a responsive layout. It shares the design of the Tailwind Admin family.

Everything runs on mock data, so no backend, external API or service is needed.

## Highlights

- 30 HTML pages
- Light and dark themes
- Responsive layout from phone to desktop
- Mock data in Portuguese (Brazil), easy to replace with a real API

## Tech stack

- HTML5
- Alpine.js
- Tailwind CSS 4
- Vite

## Requirements

- Node.js 20 or newer and npm

## Getting started

```bash
npm install
npm run dev
```

The dev server prints the local URL to open.

Demo account:

- `admin@labpanel.com.br` / `admin123`
- `biomedico@labpanel.com.br` / `bio123`

## Build for production

```bash
npm run build
```

Writes the production bundle to `dist/`; preview it locally with `npm run preview`. Any static host works; for client-side routes, point unknown paths to `index.html`.
Writes the optimised pages and assets to `dist/`. The HTML files also work when served as-is by any static server.

## Project structure

```
30 HTML pages at the root
assets/
```

## Other stacks

This template also exists in 4 other stacks. All of them are free:

- React 19: https://github.com/danilo62x/laboratory-admin-react
- Vue 3: https://github.com/danilo62x/laboratory-admin-vue3
- Angular 19: https://github.com/danilo62x/laboratory-admin-angular
- Laravel 11 + Filament v3: https://github.com/danilo62x/laboratory-admin-laravel

More free templates (admin dashboards, vertical systems and Flutter apps): https://github.com/danilo62x?tab=repositories

## License

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
