# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Residents of La Corraleja and their families and friends who participate in or follow the annual novena from 16 to 24 December.

## Product Purpose

Help participants follow each daily novena, know the assigned turn and location, and use the app easily during in-person prayer.

## Operating Context

The product supports the nine-day novena held each year from 16 to 24 December. It is used in a group prayer setting, with daily date selection, a reading view, a schedule of turns, and adjustable text size.

## Capabilities and Constraints

- Provides daily prayers and considerations for each day from 16 to 24 December.
- Provides views for today's novena, the full prayer reading, and the turns schedule.
- Supports text size adjustment and visual prayer counters.
- Supports installation as a PWA and offline cached use.
- Prayer text and turn details are maintained in `datos/textos.js` and `datos/turnos.js`.
- Some 17–24 December consideration texts and 18–24 December turn details are still placeholders or incomplete.
- Spanish is the application's language.

## Brand Commitments

- Product name: "Novenas de la Corraleja".
- The existing interface uses restrained religious/catholic visual cues: pine green, burgundy, gold, warm paper, candle imagery, and serif typography.
- Preserve the practical, devotional tone and mobile-friendly reading experience.

## Evidence on Hand

- Existing web/PWA implementation: `index.html`, `app.js`, `estilos.css`, `sw.js`, and `manifest.json`.
- Core prayer content: `datos/textos.js`.
- Annual turn data: `datos/turnos.js`.
- Existing PWA icon: `icono.svg`.
- Confirmed incomplete content is already represented by placeholders in the source data.

## Product Principles

- Make the next daily prayer easy to find and read.
- Keep participation in person practical, clear, and distraction-free.
- Preserve familiar prayer structure and terminology.
- Keep devotional content and schedule data easy to maintain.
- Present missing schedule or prayer content clearly instead of fabricating it.

## Accessibility & Inclusion

- Reading text is adjustable from 16 px to 32 px.
- Controls include visible text or ARIA labels.
- The interface includes dark-mode and safe-area styling for mobile use.
