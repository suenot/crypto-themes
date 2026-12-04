# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions follow SemVer.

## [Unreleased]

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
