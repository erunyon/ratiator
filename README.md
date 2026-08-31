# Ratiator

A tiny aspect ratio calculator. Enter an image's original width and height, then either an updated width or an updated height, and it fills in the missing dimension while preserving the aspect ratio.

Built with vanilla JavaScript and [Vite](https://vitejs.dev/). Installable as a PWA (web app manifest with icons).

## Requirements

- [Node.js](https://nodejs.org/) 18+

## Getting started

Install dependencies:

```sh
npm install
```

Start the dev server (defaults to http://localhost:5173):

```sh
npm run dev
```

## Building for production

```sh
npm run build
```

The production site is written to `dist/`. To preview the built site locally:

```sh
npm run preview
```

## Deploying / serving

Serve the **`dist/` folder**, not the project root. Files in `public/` (`manifest.json`, icons) are referenced from the site root (e.g. `/manifest.json`); Vite copies them into `dist/` at build time. Pointing a plain static file server at the project root will 404 those assets, because only Vite maps `public/` to `/`.

## Project structure

```
index.html    Page shell; loads main.js
main.js       Renders the calculator UI and handles calculation
style.css     Styles (light and dark color schemes)
public/       Static assets served at the site root (manifest, icons)
```
