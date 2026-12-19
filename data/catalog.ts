export type Palette = [bg: string, surface: string, accent: string, text: string];

export interface ThemeLogo {
  slug: string;
  file: string;
  sm: string;
}

/** Everything about a theme that is not a color. Same in light and dark. */
export interface ThemeStyle {
  font: string;
  fontDisplay: string;
  fontMono: string;
  /** Face for prices and other numbers. */
  fontNum: string;
  displayWeight: number;
  displayTracking: string;
  displayTransform: 'none' | 'uppercase';
  /** Radii in px. 999 means a pill. */
  radiusCard: number;
  radiusControl: number;
  radiusButton: number;
  /** Base spacing step in px. Paddings and gaps are multiples of it. */
  space: number;
}

/**
 * Colors beyond the four, for dense apps such as trading terminals. Each is
 * #rrggbb or #rrggbbaa. Optional ones fall back in the app (see README).
 */
export interface TerminalColors {
  /** Secondary text. */
  muted: string;
  border: string;
  /** Controls, hover and selected tabs on top of bg. */
  raised: string;
  /** Price up and price down. */
  positive: string;
  negative: string;
  /** The accent used as text on bg. */
  accentText: string;
  chartGrid: string;
  /** Window fill when it differs from surface. */
  window?: string;
  windowHeader?: string;
  windowHeaderText?: string;
  windowHeaderMuted?: string;
  /** Order book fills (depth bars or ladder zones) and the volume bar. */
  bookAsk?: string;
  bookBid?: string;
  bookVolume?: string;
  bookAskText?: string;
  bookBidText?: string;
}

/** Window chrome and widget layout of a terminal theme. Same in light and dark. */
export interface TerminalStyle {
  /** px */
  radiusWindow: number;
  headerHeight: number;
  windowPadding: number;
  windowBorder: boolean;
  shadow: boolean;
  /** Row text size in px for books and tapes; absent: the app's default. */
  rowFont?: number;
  book: 'classic' | 'bars' | 'ladder';
  tape: 'classic' | 'plain' | 'tinted';
  /** Row height in px for books and tapes. */
  rowHeight: number;
}

export interface TerminalTokens {
  style: TerminalStyle;
  light: TerminalColors;
  dark: TerminalColors;
}

export interface Theme {
  id: string;
  name: string;
  kind: 'exchange' | 'product' | 'terminal';
  note: string;
  note_ru: string;
  logo?: ThemeLogo;
  style: ThemeStyle;
  light: Palette;
  dark: Palette;
  /** Extra tokens of a terminal look; kind 'terminal' always has them. */
  terminal?: TerminalTokens;
}

export const terminalColorKeys = ['muted', 'border', 'raised', 'positive', 'negative', 'accentText', 'chartGrid'] as const;
export const terminalOptionalColorKeys = ['window', 'windowHeader', 'windowHeaderText', 'windowHeaderMuted', 'bookAsk', 'bookBid', 'bookVolume', 'bookAskText', 'bookBidText'] as const;

export const paletteKeys = ['bg', 'surface', 'accent', 'text'] as const;
