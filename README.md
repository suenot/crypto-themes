# Crypto Themes

A catalog of UI themes for exchanges, products and trading terminals at [themes.marketmaker.cc](https://themes.marketmaker.cc). A theme is a full token set: light and dark colors, fonts, display type, corner radii and spacing. This catalog is the single source of truth for the themes. The agent app (`trading/agent`) links `/css/all.css`, reads `/index/themes.json` and derives its other tokens from the four colors; it keeps no theme data of its own.

## Get started

```sh
bun install
bun run dev
bun run build
bun test
bun run typecheck
```

Use Bun 1.3 or later and Node.js 22 for the Vite tooling. The build writes the site and catalog assets to `site/dist`. Use `bun run preview` to serve the build locally.

## Catalog

`data/themes.json` is an ordered array of themes. Each theme has a slug `id`, a `name`, a `kind` of `exchange` or `product`, and descriptions in `note` (English) and `note_ru` (Russian). The `light` and `dark` palettes contain four lowercase hex colors each, in `[bg, surface, accent, text]` order. An optional `logo` contains `slug`, `file`, and `sm` from the logos catalog. `style` holds everything that is not a color and is the same in both modes:

| Field | CSS variable | Meaning |
| --- | --- | --- |
| `font`, `fontDisplay`, `fontMono`, `fontNum` | `--font`, `--font-display`, `--font-mono`, `--font-num` | Font stacks for body, headings, code and numbers |
| `displayWeight`, `displayTracking`, `displayTransform` | `--display-weight`, `--display-tracking`, `--display-transform` | Heading weight, letter spacing, `none` or `uppercase` |
| `radiusCard`, `radiusControl`, `radiusButton` | `--r-card`, `--r-ctl`, `--r-btn` | Corner radii in px, 999 is a pill |
| `space` | `--space` | Base spacing step in px; use multiples of it for padding and gaps |

The site loads Geist, Inter, IBM Plex Sans, Roboto, Source Serif 4, Space Grotesk and JetBrains Mono through `@fontsource-variable`. An app that uses a theme must load the fonts named in its stacks.

| Endpoint | Contents |
| --- | --- |
| `/index/themes.json` | Full catalog as compact JSON |
| `/css/<id>.css` | One theme's tokens plus light and dark colors as CSS variables |
| `/css/all.css` | CSS variables for every theme in catalog order |

All catalog endpoints allow cross-origin requests with `Access-Control-Allow-Origin: *`. Select a theme with `data-theme="<id>"` on the root element and set `data-mode="dark"` to use its dark colors.

### Terminal themes

Themes of kind `terminal` (Graphite, Onyx, Gold, Dusk, Ladder) are window looks for trading terminals such as Profitmaker. They carry a `terminal` block on top of the usual tokens:

| Field | CSS variable | Meaning |
| --- | --- | --- |
| `terminal.style.radiusWindow`, `headerHeight`, `windowPadding` | `--r-window`, `--window-header-h`, `--window-pad` | Window corner radius, header height and body padding in px |
| `terminal.style.windowBorder`, `shadow` | `--window-border-w`, `--window-shadow` | Border width (0 or 1px) and shadow (`none` or a soft drop shadow) |
| `terminal.style.rowHeight`, `rowFont` | `--row-h`, `--row-font` | Row height and text size of order books and tapes |
| `terminal.style.book`, `tape` | none (JSON only) | Order book style (`classic`, `bars`, `ladder`) and tape style (`classic`, `plain`, `tinted`) |
| `terminal.light` / `terminal.dark`: `muted`, `border`, `raised`, `positive`, `negative`, `accentText`, `chartGrid` | `--muted`, `--border`, `--raised`, `--positive`, `--negative`, `--accent-text`, `--chart-grid` | Secondary text, borders, controls on the background, price up and down, the accent as text, chart grid |
| optional: `window`, `windowHeader`, `windowHeaderText`, `windowHeaderMuted` | `--window`, `--window-header`, `--window-header-text`, `--window-header-muted` | Window fill and header colors when they differ from `surface` and the text colors |
| optional: `bookAsk`, `bookBid`, `bookVolume`, `bookAskText`, `bookBidText` | `--book-ask`, `--book-bid`, `--book-volume`, `--book-ask-text`, `--book-bid-text` | Order book fills (depth bars or ladder zones), the volume bar and side text colors |

Colors are `#rrggbb` or `#rrggbbaa`. An app falls back to its own derived values for an optional color a theme leaves out. Themes of other kinds have no `terminal` block.

The dark stylesheet only adds to the light one. A color set in light mode alone would therefore stay in force in dark mode, so `terminal.dark` must set every optional color that `terminal.light` sets. `bun test` checks this, and it checks readability in both modes against the window fill:
- text at 4.5:1 or more;
- muted text, price up and down, and book text at 3:1 or more;
- header text at 4.5:1 or more on the header;
- with `windowBorder` on, a border that differs from the background (1.15:1 or more).

To add a theme, edit `data/themes.json`, update the expected IDs in `data/themes.test.ts`, and run `bun test`.

For a theme with a matching logo, use the original at `https://logos.marketmaker.cc/exchange-logos/<file>` or the thumbnail at `https://logos.marketmaker.cc/exchange-logos/sm/<slug>.webp`. Keep both images hosted on the logos service.

## Deploy

On the development Mac, sign in to Cloudflare through Wrangler OAuth with `bun x wrangler@latest login`. Run the tests and typecheck, then deploy.

```sh
bun run deploy
```

Wrangler serves the built static assets on `themes.marketmaker.cc`. After deployment, check `/`, `/index/themes.json`, and `/css/binance.css`.
