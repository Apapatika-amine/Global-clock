# Global Clock

A premium, real-time world clock built with React + Vite and pure CSS. No backend, no external runtime dependencies.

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
npm run lint      # oxlint
```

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
