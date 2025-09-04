import type { ThemeTypes } from '@/types/theme/ThemeTypes';

const DARK_THEME: ThemeTypes = {
    name: 'DARK_THEME',
    dark: true, 
    variables: {
        'border-color': '#e0e6eb',
        'border-opacity': 0.2,
    },
   
    colors: {
        primary: '#D4AF37', // Gold
        secondary: '#000000', // Black
        muted: '#D4AF37', // Gold
        white: '#ffffff',
        lightgray: '#222',
    dark: '#ffffff', // Text color for dark theme
    surface: '#181818', // Slightly lighter than pure black for contrast
    darkgray: '#222',
    accent: '#D4AF37'
    }
};

export { DARK_THEME };
