# Global Clock

A premium, real-time world clock built with React + Vite and pure CSS. No backend, no external runtime dependencies.

**Live demo:** https://apapatika-amine.github.io/Global-clock/

## Features

- **Digital view** — glowing LED-style `HH:MM:SS` display that updates every second
- **Analog view** — SVG clock face with smooth, continuously moving hands
- **12/24-hour format** with AM/PM indicator
- **Live date** — weekday, day, month, year, and time-of-day label
- **15 time zones** including a device-local option, with fractional offsets (India, Nepal)
- **Dark / light themes** with glassmorphism panels and neon glow effects
- **Animated background** with floating orbs, grid, and twinkling particles
- **Fullscreen mode** and a collapsible settings panel
- **Responsive layout** for desktop, tablet, and mobile

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Other commands

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run deploy    # build and publish to GitHub Pages (gh-pages branch)
npm run lint      # oxlint
```

## Deployment

The site is hosted on GitHub Pages from the `gh-pages` branch. After making changes on `main`:

```bash
git push
npm run deploy
```

GitHub Pages serves the updated build within about a minute at https://apapatika-amine.github.io/Global-clock/.

## Project structure

```
src/
  App.jsx                  layout, state, fullscreen
  index.css                theme tokens, glassmorphism, animations, responsive rules
  utils/timeUtils.js       timezone offset math shared by all views
  components/
    DigitalClock.jsx       LED-style digital time
    AnalogClock.jsx        SVG analog clock with requestAnimationFrame hands
    DateDisplay.jsx        localized date + day-part label
    ClockSettings.jsx      preferences panel
    TimeZoneSelector.jsx   searchable-style city dropdown
    ThemeToggle.jsx        dark/light switch
```
