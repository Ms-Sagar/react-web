export type Theme = 'dark' | 'light';

export interface ThemeConfig {
  name: string;
  label: string;
  background: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  accent: string;
  accentHover: string;
  cards: string;
  buttons: string;
}

export const themeConfig: Record<Theme, ThemeConfig> = {
  dark: {
    name: 'Dark',
    label: 'Dark Mode',
    background: '#050816',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
    border: 'rgba(255, 255, 255, 0.1)',
    accent: '#38bdf8',
    accentHover: '#7dd3fc',
    cards: 'rgba(15, 23, 42, 0.7)',
    buttons: 'rgba(255, 255, 255, 0.05)',
  },
  light: {
    name: 'Light',
    label: 'Light Mode',
    background: '#f8fafc',
    textPrimary: '#0f172a',
    textSecondary: '#64748b',
    border: 'rgba(0, 0, 0, 0.1)',
    accent: '#0284c7',
    accentHover: '#0ea5e9',
    cards: '#ffffff',
    buttons: 'rgba(0, 0, 0, 0.05)',
  },
};