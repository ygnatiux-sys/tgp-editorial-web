import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,sm,svg,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				serif: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
				sans: ['"Inter"', ...defaultTheme.fontFamily.sans],
			},
			colors: {
				'void': '#0b0b0b',
				'ash': '#eaeaea',
			},
			// --- AQUÍ ESTÁ EL TRUCO CINEMÁTICO ---
			transitionTimingFunction: {
				'cinema-in-out': 'cubic-bezier(0.22, 1, 0.36, 1)', // Suave y elegante
			},
			transitionDelay: {
				'short': '150ms',
				'mid': '350ms',
				'long': '550ms',
			},
			opacity: {
				'70': '0.7', // Opacidad inicial para los títulos
			},
		},
	},
	plugins: [],
}
