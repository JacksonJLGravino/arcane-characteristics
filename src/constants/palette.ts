export type ThemeMode = 'dark' | 'light';

export const Palettes = {
  dark: {
    background: '#0a0d14',
    panel: '#121824',
    input: '#0b111c',
    border: '#283246',
    text: '#e2e8f0',
    body: '#c4ccda',
    muted: '#8e9aae',
    accent: '#d97706',
    accentLight: '#f4bd63',
    primaryText: '#17120c',
    red: '#f87171',
    blue: '#38bdf8',
    green: '#34d399',
    selected: '#583710',
    badgeBackground: '#241a11',
    badgeBorder: '#68471f',
    badgeText: '#e8b966',
    iconBackground: '#512e0f',
  },
  light: {
    background: '#f5f2ea',
    panel: '#fffefa',
    input: '#ffffff',
    border: '#d8d1c3',
    text: '#202938',
    body: '#394354',
    muted: '#657081',
    accent: '#a85b08',
    accentLight: '#87450a',
    primaryText: '#ffffff',
    red: '#b42318',
    blue: '#026aa2',
    green: '#087443',
    selected: '#f7e6c9',
    badgeBackground: '#fff2db',
    badgeBorder: '#e6c48c',
    badgeText: '#7c4300',
    iconBackground: '#fae8c8',
  },
} as const;

export type ThemePalette = (typeof Palettes)[ThemeMode];

export function getPalette(mode: ThemeMode): ThemePalette {
  return Palettes[mode];
}
