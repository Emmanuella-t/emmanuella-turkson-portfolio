/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'var(--background)',
  			foreground: 'var(--foreground)',
  			card: {
  				DEFAULT: 'var(--card)',
  				foreground: 'var(--card-foreground)'
  			},
  			popover: {
  				DEFAULT: 'var(--popover)',
  				foreground: 'var(--popover-foreground)'
  			},
  			primary: {
  				DEFAULT: 'var(--primary)',
  				foreground: 'var(--primary-foreground)'
  			},
  			secondary: {
  				DEFAULT: 'var(--secondary)',
  				foreground: 'var(--secondary-foreground)'
  			},
  			muted: {
  				DEFAULT: 'var(--muted)',
  				foreground: 'var(--muted-foreground)'
  			},
  			accent: {
  				DEFAULT: 'var(--accent)',
  				foreground: 'var(--accent-foreground)'
  			},
  			destructive: {
  				DEFAULT: 'var(--destructive)',
  				foreground: 'var(--destructive-foreground)'
  			},
  			border: 'var(--border)',
  			input: 'var(--input)',
  			ring: 'var(--ring)',
  			chart: {
  				'1': 'var(--chart-1)',
  				'2': 'var(--chart-2)',
  				'3': 'var(--chart-3)',
  				'4': 'var(--chart-4)',
  				'5': 'var(--chart-5)'
  			},
  			sidebar: {
  				DEFAULT: 'var(--sidebar-background)',
  				foreground: 'var(--sidebar-foreground)',
  				primary: 'var(--sidebar-primary)',
  				'primary-foreground': 'var(--sidebar-primary-foreground)',
  				accent: 'var(--sidebar-accent)',
  				'accent-foreground': 'var(--sidebar-accent-foreground)',
  				border: 'var(--sidebar-border)',
  				ring: 'var(--sidebar-ring)'
  			},
  			// Brand tokens; same values as --brand-* in index.css.
  			brand: {
  				espresso: '#1C0A08',
  				cream: '#FFEDDA',
  				vellum: '#FFEDAD',
  				ink: '#401216',
  				wine: '#63333A',
  				gold: '#BC7821',
  				goldlit: '#E0A13A'
  			},
  			gold: '#BC7821',
  			cream: '#FFEDAD',
  			burgundy: '#1C0A08',
  			surface: '#240E08',
  			mutedSurface: '#3A1A10',
  			cs: {
  				bg: 'rgb(var(--cs-bg) / <alpha-value>)',
  				alt: 'rgb(var(--cs-alt) / <alpha-value>)',
  				ink: 'rgb(var(--cs-ink) / <alpha-value>)',
  				soft: 'rgb(var(--cs-soft) / <alpha-value>)',
  				muted: 'rgb(var(--cs-muted) / <alpha-value>)',
  				border: 'rgb(var(--cs-border) / <alpha-value>)',
  				accent: 'rgb(var(--cs-accent) / <alpha-value>)',
  				inkbg: 'rgb(var(--cs-ink-bg) / <alpha-value>)',
  				onink: 'rgb(var(--cs-onink) / <alpha-value>)',
  				card: 'rgb(var(--cs-card) / <alpha-value>)'
  			}
  		},
  		fontFamily: {
  			display: ['Cormorant Garamond', 'serif'],
  			body: ['DM Sans', 'sans-serif'],
  			mono: ['JetBrains Mono', 'monospace'],
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}