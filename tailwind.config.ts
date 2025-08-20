import type { Config } from 'tailwindcss';

const config: Config = {
    content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {
            colors: {
                primary: 'hsl(var(--primary))',
                'primary-dark': 'hsl(var(--primary-dark))',
                'primary-glow': 'hsl(var(--primary-glow))',
                'accent-blue': 'hsl(var(--accent-blue))',
                'accent-purple': 'hsl(var(--accent-purple))',
                'accent-cyan': 'hsl(var(--accent-cyan))',
                'background-dark': 'hsl(var(--background-dark))',
                'background-darker': 'hsl(var(--background-darker))',
                'background-black': 'hsl(var(--background-black))',
                'text-primary': 'hsl(var(--text-primary))',
                'text-secondary': 'hsl(var(--text-secondary))',
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-primary': 'var(--gradient-primary)',
                'gradient-cosmic': 'var(--gradient-cosmic)',
                'gradient-glass': 'var(--gradient-glass)',
            },
            boxShadow: {
                'glow': 'var(--shadow-glow)',
                'cosmic': 'var(--shadow-cosmic)',
                'glass': 'var(--shadow-glass)',
            },
            animation: {
                'fade-in': 'fade-in 0.6s ease-out',
                'slide-up': 'slide-up 0.8s ease-out',
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                'fade-in': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                'slide-up': {
                    '0%': { opacity: '0', transform: 'translateY(40px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                'glow-pulse': {
                    '0%': { boxShadow: '0 0 20px hsl(var(--primary) / 0.5)' },
                    '100%': { boxShadow: '0 0 40px hsl(var(--primary) / 0.8)' }
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                }
            },
        },
    },
    plugins: [],
};
export default config;
