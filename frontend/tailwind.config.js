/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                cyber: {
                    dark: '#0a0a0f',
                    cyan: '#00f0ff',
                    neon: '#39ff14',
                    warn: '#ff003c',
                }
            },
            backgroundImage: {
                'cyber-grid': 'linear-gradient(to right, #00f0ff1a 1px, transparent 1px), linear-gradient(to bottom, #00f0ff1a 1px, transparent 1px)',
            }
        },
    },
    plugins: [],
}
