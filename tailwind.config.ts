import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['var(--font-playfair)', 'Georgia', 'serif'],
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
            colors: {
                navy: {
                    950: '#030712',
                    900: '#070D1F',
                    800: '#0D1629',
                    700: '#131F38',
                    600: '#1A2848',
                    500: '#1E3054',
                    400: '#2A4070',
                },
                surface: { DEFAULT: '#0D1629', 2: '#131F38', 3: '#1A2848' },
                electric: { 400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB' },
            },
            backgroundImage: {
                'grid-pattern': `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(30 48 84 / 0.5)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
                'glow-amber': 'radial-gradient(ellipse at center, rgba(245,158,11,0.15) 0%, transparent 70%)',
                'glow-blue': 'radial-gradient(ellipse at center, rgba(59,130,246,0.15) 0%, transparent 70%)',
            },
            animation: {
                'fade-up': 'fadeUp 0.6s ease-out forwards',
                'fade-in': 'fadeIn 0.4s ease-out forwards',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
                float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
            },
            boxShadow: {
                'glow-amber': '0 0 30px rgba(245,158,11,0.3)',
                'glow-blue': '0 0 30px rgba(59,130,246,0.3)',
                'card': '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
            },
        },
    },
    plugins: [],
}

export default config