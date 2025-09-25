import type { Config } from 'tailwindcss';

export const TABLET_WIDTH = 768;
export const LAPTOP_WIDTH = 1024;
export const DESKTOP_WIDTH = 1920;

const config = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	prefix: '',
	theme: {
		screens: {
			tablet: `${TABLET_WIDTH}px`,
			laptop: `${LAPTOP_WIDTH}px`,
			pc: `${DESKTOP_WIDTH}px`,
		},
		fontFamily: {
			main: ['"Kalnia"', 'sans-serif'],
			secondary: ['"Koulen"', 'serif'],
		},
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				backgroundMain: '#241010',
				primaryColor: '#DD004D',
				secondaryColor: '#82161F',
				textColor: '#EFDBBF',

				selectBlue: '#7B31F5',
				selectSecondary: '#BD98FA',
				unselected: '#9A8781',
				blurPink: '#d8a3a3b3',
				blurGray: '#373737b3',
				outfitSelected: '#251e16c4',

				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
				'4xl': '2rem',
				'5xl': '3rem',
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0) translateX(0)' },
					'50%': { transform: 'translateY(-20px) translateX(20px)' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				float: 'float 5s ease-in-out infinite',
			},
			zIndex: {
				'-1': '-1',
			},
			scale: {
				'122': '1.22',
			},
			dropShadow: {
				glow: '0 0 35px rgba(255, 255, 255, 0.7)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
} satisfies Config;

export default config;
