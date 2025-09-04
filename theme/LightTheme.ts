import type { ThemeTypes } from '@/types/theme/ThemeTypes';

const LIGHT_THEME: ThemeTypes = {
    name: 'LIGHT_THEME',
    dark: false,
    variables: {
        'border-color': '#e0e6eb',
        'border-opacity': 1,
    },
    colors: {
        primary: '#D4AF37', // Gold
        secondary: '#000000', // Black
        muted: '#D4AF37', // Gold
        white: '#ffffff',
        lightgray: '#F4F8FA',
        dark: '#000000',
        surface: '#ffffff',
        accent: '#D4AF37'
    }
};

export { LIGHT_THEME };
