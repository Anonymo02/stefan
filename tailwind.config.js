// Shared Tailwind CSS configuration for all pages.
// Must be loaded as a plain (non-module) script AFTER the Tailwind CDN script
// and WITHOUT defer, so it runs synchronously before DOMContentLoaded fires.
tailwind.config = {
    theme: {
        extend: {
            colors: {
                dark:          '#0a0a0a',
                gold28:        '#b39b5e',
                neon:          '#ff00ff',
                neonBlue:      '#00ffff',
                neonGreen:     '#39ff14',
                acai:          '#c83246',
                zero:          '#e65c7b',
                waldmeister:   '#78c846',
                sourcherry:    '#c82828',
                limetteminze:  '#8cd264',
                sourmangokiwi: '#f0c846',
                honigmelone:   '#f0dc46',
                classic:       '#8c96a0',
                ananaskokos:   '#64b4b4'
            },
            fontFamily: {
                heading: ['Anton', 'sans-serif'],
                body:    ['Inter', 'sans-serif']
            },
            animation: {
                'marquee-left':  'marquee-left  20s linear infinite',
                'marquee-right': 'marquee-right 20s linear infinite',
            },
            keyframes: {
                'marquee-left': {
                    '0%':   { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' }
                },
                'marquee-right': {
                    '0%':   { transform: 'translateX(-50%)' },
                    '100%': { transform: 'translateX(0)' }
                }
            }
        }
    }
};
