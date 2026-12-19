# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions follow SemVer.

## [Unreleased]

## [0.3.1] - 2026-12-20

### Fixed
- Graphite (#3) uses the system UI font for text and headings, as the Profitmaker terminal draws its default palette; Geist stays an opt-in font in the terminal's appearance settings. Numbers keep their monospace stack.

## [0.3.0] - 2026-12-19

### Added
- Terminal themes (#1): a third kind, `terminal`, for window looks of trading terminals, with an optional `terminal` block: extra colors per mode (secondary text, borders, raised controls, price up and down, the accent as text, chart grid, window and header fills, order book fills) and window chrome (radius, header height, padding, border, shadow, row height and font, order book and tape style). The stylesheets emit them as CSS variables; other themes are unchanged.
- Five terminal themes from the Profitmaker terminal: Graphite (its default), Onyx, Gold, Dusk and Ladder. Gold and Dusk get new light palettes.
- The site filters terminal themes.

## [0.2.0] - 2026-12-04

### Added
- Theme `manipulators`: acid lime on near-black with Space Grotesk and JetBrains Mono, the style of the marketmaker.cc motion explainers (Manipulator Warehouse, Control Panel).
- The site loads Space Grotesk and JetBrains Mono for the preview.
- The footer shows the site version.

## [0.1.0] - 2026-11-21

### Added
- themes.marketmaker.cc: a catalog of exchange and product themes with light and dark colors.
- Themes are full token sets: fonts, display type, corner radii and spacing, served as `/css/<id>.css`, `/css/all.css` and `/index/themes.json` with CORS `*`.
- The catalog is the single source of truth; apps link it instead of copying palettes.
