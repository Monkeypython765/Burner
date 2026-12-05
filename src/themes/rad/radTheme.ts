import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// RADimpression "RAD mono" palette, taken from the Figma file's variables.
const ink = '#141414';
const page = '#FFFFFE';
const muted = '#5A5A5A';
const line = '#D6D6D2';
const paper = '#F2F2F0';
const placeholder = '#DCDCD8';
const night = '#0E0E0E';
const nightCard = '#262626';
const snow = '#FDFDFD';

const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const serif = '"Instrument Serif", Georgia, serif';

// Uppercase Inter display headings. Size, weight and leading sit in the +level rules.
const display = {
  fontFamily: 'var(--font-family-heading)',
  textTransform: 'uppercase',
  color: 'var(--color-text-primary)',
};

const band = (paddingBlock: string) => ({
  backgroundColor: 'var(--color-background-body)',
  paddingBlock,
  paddingInline: '64px',
  borderRadius: '0',
});

export const radTheme = defineTheme({
  name: 'rad',
  extends: neutralTheme,
  typography: {
    body: {family: 'Inter', fallbacks: sans},
    heading: {family: 'Inter', fallbacks: sans},
  },
  tokens: {
    '--color-background-body': [page, night],
    '--color-background-surface': [page, night],
    '--color-background-card': [page, night],
    '--color-background-muted': [placeholder, nightCard],
    '--color-text-primary': [ink, snow],
    '--color-text-secondary': [muted, '#A3A3A0'],
    '--color-border': [line, '#2E2E2E'],
    '--color-border-emphasized': [ink, snow],
    '--color-accent': [ink, snow],
    '--color-on-accent': [snow, ink],
  },
  components: {
    section: {
      // Page bands: 64px page margin, block padding per band.
      'variant:rad-band': band('40px'),
      'variant:rad-paper': {...band('40px'), backgroundColor: `light-dark(${paper}, ${night})`},
      'variant:rad-cta': band('120px'),
      'variant:rad-footer': band('28px'),
      'variant:rad-nav': band('24px'),
    },
    card: {
      // Grey stand-in for photos and video until real media arrives.
      'variant:rad-media': {
        backgroundColor: 'var(--color-background-muted)',
        borderWidth: '0',
        borderRadius: '4px',
        overflow: 'hidden',
      },
    },
    heading: {
      'type:rad-hero': {...display, letterSpacing: '-1.24px'},
      'type:rad-section': {...display, letterSpacing: '-0.72px'},
      'type:rad-reels': {...display, letterSpacing: '-2.4px'},
      'type:rad-cta': {...display, letterSpacing: '-1.2px'},
      'type:rad-title': {letterSpacing: '-1.02px'},
      'type:rad-card': {color: 'var(--color-text-primary)'},
      'type:rad-hero+level:1': {fontSize: '124px', fontWeight: '600', lineHeight: '0.92'},
      'type:rad-section+level:2': {fontSize: '72px', fontWeight: '600', lineHeight: '0.92'},
      'type:rad-reels+level:2': {fontSize: '120px', fontWeight: '600', lineHeight: '0.92'},
      'type:rad-cta+level:2': {fontSize: '120px', fontWeight: '600', lineHeight: '0.92'},
      'type:rad-title+level:3': {fontSize: '34px', fontWeight: '600', lineHeight: '1.05'},
      'type:rad-card+level:3': {fontSize: '26px', fontWeight: '600', lineHeight: '1.15'},
    },
    text: {
      // Serif italic accent inside the display headings ("your location.").
      'type:rad-serif': {
        fontFamily: serif,
        fontStyle: 'italic',
        fontWeight: '400',
        textTransform: 'none',
        fontSize: 'inherit',
        lineHeight: 'inherit',
        letterSpacing: '0',
        color: 'inherit',
      },
      'type:rad-numeral': {fontFamily: serif, fontStyle: 'italic', fontSize: '112px', lineHeight: '0.9', letterSpacing: '-3.36px'},
      'type:rad-mood': {fontFamily: serif, fontStyle: 'italic', fontSize: '40px', lineHeight: '1'},
      'type:rad-hint': {fontFamily: serif, fontStyle: 'italic', fontSize: '22px', color: 'var(--color-text-secondary)'},
      'type:rad-brand': {fontSize: '22px', fontWeight: '600'},
      'type:rad-lead': {fontSize: '20px', lineHeight: '1.5', color: 'var(--color-text-secondary)'},
      'type:rad-body': {fontSize: '19px', lineHeight: '1.5', color: 'var(--color-text-secondary)'},
      'type:rad-small': {fontSize: '17px', lineHeight: '1.5', color: 'var(--color-text-secondary)'},
      'type:rad-nav': {fontSize: '15px', fontWeight: '500'},
      'type:rad-meta': {fontSize: '13px', fontWeight: '500', color: 'var(--color-text-secondary)'},
      'type:rad-eyebrow': {fontSize: '11px', fontWeight: '500', letterSpacing: '0.88px', textTransform: 'uppercase', color: 'var(--color-text-secondary)'},
    },
    button: {
      base: {borderRadius: '999px', fontWeight: '500'},
      'size:lg': {paddingBlock: '18px', paddingInline: '32px', fontSize: '18px', height: 'auto'},
      'variant:primary': {backgroundColor: 'var(--color-text-primary)', color: 'var(--color-background-body)'},
      'variant:secondary': {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--color-border-emphasized)',
      },
      // Round white play button on the video and reel placeholders.
      'variant:rad-play': {backgroundColor: snow, color: ink, borderRadius: '999px'},
      'variant:rad-play+size:lg': {width: '112px', height: '112px'},
      'variant:rad-play+size:md': {width: '48px', height: '48px'},
    },
    token: {
      base: {
        backgroundColor: 'transparent',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--color-border-emphasized)',
        borderRadius: '999px',
        color: 'var(--color-text-primary)',
        fontWeight: '500',
      },
      // Figma chip: 15px label, 8px by 16px padding.
      'size:lg': {fontSize: '15px', paddingBlock: '8px', paddingInline: '16px', height: 'auto'},
      'size:md': {fontSize: '15px', paddingBlock: '6px', paddingInline: '14px', height: 'auto'},
    },
  },
});

export const colorModes = ['light', 'dark'];
