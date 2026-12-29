# Anas Zia — Portfolio

React 18 + Vite, plain CSS. No UI or animation libraries.

## Run it (Windows cmd)

```
cd anas-portfolio
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```
npm run build
npm run preview
```

The production files go to `dist/`.

## Where things live

```
public/              Anas-Zia-CV.pdf, anas-portrait.webp, favicon.svg
src/data/            all text content (projects, timeline, skills, services, steps, contact)
src/components/      one file per section
src/styles/tokens.css      colours and fonts (change --accent to re-colour the site)
src/styles/global.css      layout and styling
src/styles/animations.css  all motion (respects "reduce motion")
```

To edit content, change only the files in `src/data/`.

## Deploy on Vercel

1. Push this folder to a new GitHub repo.
2. On vercel.com: Add New → Project → import the repo.
3. Framework preset: Vite. Build command `npm run build`, output `dist`. Deploy.

## Browser support

Scroll-triggered animations (section reveals, progress bar, heading squiggles) run in
Chrome, Edge and Safari 26+. Other browsers show everything without those effects.
