export type ThemeName = 'cosmic' | 'daylight' | 'violet';

export interface ThemePalette {
  pageBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  navBorder: string;
  ringStroke: string;
  ringStrokeStrong: string;
  starsDisplay: 'block' | 'none';
  coreHalo: string;
  panelBg: string;
  panelBorder: string;
  cardSurface: string;
  cardBorder: string;
  chipBg: string;
  chipText: string;
}

export const themes: Record<ThemeName, ThemePalette> = {
  cosmic: {
    pageBg: 'transparent',
    textPrimary: '#FDFDFD',
    textSecondary: 'rgba(253,253,253,0.66)',
    textMuted: 'rgba(253,253,253,0.42)',
    navBorder: 'rgba(255,255,255,0.10)',
    ringStroke: 'rgba(212,171,207,0.14)',
    ringStrokeStrong: 'rgba(212,171,207,0.24)',
    starsDisplay: 'block',
    coreHalo: 'rgba(161,73,150,0.55)',
    panelBg: '#1b1330',
    panelBorder: 'rgba(255,255,255,0.12)',
    cardSurface: 'rgba(255,255,255,0.04)',
    cardBorder: 'rgba(255,255,255,0.09)',
    chipBg: 'rgba(255,255,255,0.07)',
    chipText: 'rgba(253,253,253,0.78)',
  },
  daylight: {
    pageBg: '#F8F8F7',
    textPrimary: '#121212',
    textSecondary: '#6D6D6D',
    textMuted: '#929292',
    navBorder: '#E0E0E0',
    ringStroke: '#ECDFEA',
    ringStrokeStrong: '#E2C7DE',
    starsDisplay: 'none',
    coreHalo: 'rgba(161,73,150,0.20)',
    panelBg: '#FDFDFD',
    panelBorder: '#E0E0E0',
    cardSurface: '#FDFDFD',
    cardBorder: '#E0E0E0',
    chipBg: '#F6EDF5',
    chipText: '#72346B',
  },
  violet: {
    pageBg: 'radial-gradient(135% 105% at 50% 28%, #FEF9F5 0%, #F6EDF5 55%, #E9D6E6 100%)',
    textPrimary: '#391C34',
    textSecondary: '#72346B',
    textMuted: '#9A6B92',
    navBorder: '#E2C7DE',
    ringStroke: 'rgba(161,73,150,0.16)',
    ringStrokeStrong: 'rgba(161,73,150,0.28)',
    starsDisplay: 'none',
    coreHalo: 'rgba(161,73,150,0.32)',
    panelBg: '#FFFFFF',
    panelBorder: '#E2C7DE',
    cardSurface: '#FFFFFF',
    cardBorder: '#EAD7E7',
    chipBg: '#F6EDF5',
    chipText: '#72346B',
  },
};

export function getPalette(name: ThemeName = 'cosmic'): ThemePalette {
  return themes[name] ?? themes.cosmic;
}
