import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/** One mode only: a warm off-white drafting sheet with dark blue line ink. */
export const colorModes = ['light'];

// The values live in src/app/globals.css, so each colour is set in one place.
const paper = 'var(--color-paper)';
const paper2 = 'var(--color-paper-2)';
const paper3 = 'var(--color-paper-3)';
const ink = 'var(--color-ink)';
const ink2 = 'var(--color-ink-2)';
const muted = 'var(--color-muted)';
const rule = 'var(--color-rule)';
const rule2 = 'var(--color-rule-2)';
const onInk = 'var(--color-on-ink)';
const pencil = 'var(--color-pencil)';
const moss = 'var(--color-moss)';
const sepia = 'var(--color-sepia)';

export const sheetTheme = defineTheme({
  name: 'sheet',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'IBM Plex Sans', fallbacks: 'ui-sans-serif, sans-serif'},
    heading: {family: 'Chakra Petch', fallbacks: 'ui-sans-serif, sans-serif', weight: 'semibold'},
    code: {family: 'IBM Plex Mono', fallbacks: 'ui-monospace, monospace'},
  },
  radius: {base: 0, multiplier: 0},
  tokens: {
    '--color-background-body': paper,
    '--color-background-surface': paper,
    '--color-background-card': paper3,
    '--color-background-popover': paper3,
    '--color-background-muted': paper2,
    '--color-text-primary': ink,
    '--color-text-secondary': ink2,
    '--color-text-accent': ink,
    '--color-icon-primary': ink,
    '--color-icon-secondary': muted,
    '--color-icon-accent': ink,
    '--color-accent': ink,
    '--color-accent-muted': rule2,
    '--color-on-accent': onInk,
    '--color-border': rule2,
    '--color-border-emphasized': rule,
    '--color-border-control': rule,
    '--color-neutral': paper2,
    '--color-syntax-background': paper3,
    '--color-syntax-comment': muted,
    '--color-syntax-keyword': pencil,
    '--color-syntax-tag': ink,
    '--color-syntax-attribute': pencil,
    '--color-syntax-string': moss,
    '--color-syntax-punctuation': muted,
    '--color-syntax-operator': pencil,
    '--color-syntax-property': pencil,
    '--color-syntax-function': ink,
    '--color-syntax-variable': ink,
    '--color-syntax-constant': sepia,
    '--color-syntax-number': sepia,
    '--color-syntax-type': ink2,
  },
  components: {
    tab: {base: {minHeight: '44px', paddingInline: '18px'}},
    'tab-indicator': {base: {display: 'none'}}, // The glass pill marks the selected tab
    button: {
      base: {minHeight: '48px', paddingInline: '24px', fontWeight: '500'},
      'variant:secondary': {
        backgroundColor: 'transparent',
        border: `1px solid ${rule}`,
      },
    },
  },
});
