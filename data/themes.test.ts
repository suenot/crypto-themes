import { expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { terminalColorKeys, terminalOptionalColorKeys, type Theme, type ThemeLogo } from './catalog';
import { cssFile } from '../site/src/lib/formats';
import themes from './themes.json';

const iconsCatalog = new URL('../../icons/data/exchanges.json', import.meta.url);

test('lists the themes in source order with unique slug IDs', () => {
  const ids = themes.map(theme => theme.id);
  expect(ids).toEqual(['marketmaker', 'warehouse', 'manipulators', 'reforms', 'claude', 'codex', 'binance', 'bybit', 'tinvest', 'cscalp', 'graphite', 'onyx', 'gold', 'dusk', 'ladder']);
  expect(new Set(ids).size).toBe(ids.length);
  for (const id of ids) expect(id).toMatch(/^[a-z0-9]+$/);
});

test('uses valid theme kinds, notes, and four-color palettes', () => {
  const exchanges = ['binance', 'bybit', 'tinvest'];
  const terminals = ['graphite', 'onyx', 'gold', 'dusk', 'ladder'];
  for (const theme of themes) {
    expect(theme.kind).toBe(exchanges.includes(theme.id) ? 'exchange' : terminals.includes(theme.id) ? 'terminal' : 'product');
    expect(theme.note.trim()).not.toBe('');
    expect(theme.note_ru.trim()).not.toBe('');
    expect(theme.note_ru).not.toMatch(/[ё«»]/);
    for (const palette of [theme.light, theme.dark]) {
      expect(palette).toHaveLength(4);
      for (const color of palette) expect(color).toMatch(/^#[0-9a-f]{6}$/);
    }
  }
});

test('gives every theme a complete style token set', () => {
  for (const { style } of themes) {
    for (const key of ['font', 'fontDisplay', 'fontMono', 'fontNum'] as const) expect(style[key].trim()).not.toBe('');
    expect(style.displayWeight).toBeGreaterThanOrEqual(100);
    expect(style.displayWeight).toBeLessThanOrEqual(900);
    expect(style.displayTracking).toMatch(/^-?\d+(\.\d+)?em$/);
    expect(['none', 'uppercase']).toContain(style.displayTransform);
    for (const radius of [style.radiusCard, style.radiusControl, style.radiusButton]) {
      expect(Number.isInteger(radius)).toBe(true);
      expect(radius).toBeGreaterThanOrEqual(0);
      expect(radius).toBeLessThanOrEqual(999);
    }
    expect(style.space).toBeGreaterThanOrEqual(2);
    expect(style.space).toBeLessThanOrEqual(8);
  }
});

test('gives every terminal theme full extra colors and window chrome, and only them', () => {
  const hex = /^#[0-9a-f]{6}([0-9a-f]{2})?$/;
  for (const theme of themes as Theme[]) {
    if (theme.kind !== 'terminal') {
      expect(theme.terminal).toBeUndefined();
      continue;
    }
    const t = theme.terminal!;
    for (const mode of [t.light, t.dark]) {
      for (const key of terminalColorKeys) expect(mode[key]).toMatch(hex);
      for (const [key, value] of Object.entries(mode)) {
        expect([...terminalColorKeys, ...terminalOptionalColorKeys] as string[]).toContain(key);
        expect(value).toMatch(hex);
      }
    }
    const s = t.style;
    for (const px of [s.radiusWindow, s.headerHeight, s.windowPadding, s.rowHeight]) {
      expect(Number.isInteger(px)).toBe(true);
      expect(px).toBeGreaterThanOrEqual(0);
    }
    expect(s.headerHeight).toBeGreaterThanOrEqual(16);
    expect(['classic', 'bars', 'ladder']).toContain(s.book);
    expect(['classic', 'plain', 'tinted']).toContain(s.tape);
  }
});

test('writes the terminal tokens into the theme stylesheet', () => {
  const graphite = (themes as Theme[]).find(theme => theme.id === 'graphite')!;
  const css = cssFile(graphite);
  expect(css).toContain('--window-header-h: 40px;');
  expect(css).toContain('--muted: ');
  expect(css).toContain('--window: #1e2230f2;');
  const binance = (themes as Theme[]).find(theme => theme.id === 'binance')!;
  expect(cssFile(binance)).not.toContain('--muted');
});

test('provides logos for Binance and Bybit only', () => {
  expect(themes.filter(theme => theme.logo).map(theme => theme.id)).toEqual(['binance', 'bybit']);
});

test.skipIf(!existsSync(iconsCatalog))('uses logo metadata from the icons catalog', () => {
  const exchanges: ThemeLogo[] = JSON.parse(readFileSync(iconsCatalog, 'utf8'));
  for (const theme of themes) {
    if (!theme.logo) continue;
    const match = exchanges.find(exchange => exchange.slug === theme.id);
    expect(match).toMatchObject(theme.logo);
  }
});
