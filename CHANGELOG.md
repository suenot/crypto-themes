# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions follow SemVer.

## [Unreleased]

## [0.5.0] - 2026-12-23

### Changed
- The `marketmaker` theme follows the current marketmaker.cc style: Space Grotesk with JetBrains Mono, acid lime on near-black (light: dark green accent on warm white), cards 16px, controls 12px. It replaces Geist and graphite. Apps that use the theme must load the two new fonts.

## [0.4.0] - 2026-12-21

### Changed
- Gold and Onyx draw a thin border around terminal windows (#5). Onyx light uses a border color that differs from its background.
- Graphite light uses a darker green for price up (`#129a5a`), readable on white.

### Fixed
- Ladder dark mode sets its own book text and header text colors (#5). It used to inherit the light values (`#121212`), which drew order book numbers, the scalper ladder, bubbles and clusters dark on dark.

### Added
- Tests guard both kinds of fault:
  - every optional color set in light mode is also set in dark mode;
  - text, muted text, price colors, book text and header text keep a minimum contrast on the window in both modes;
  - a theme with borders has a border color that differs from its background.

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
