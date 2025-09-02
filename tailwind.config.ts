import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					glow: 'hsl(var(--primary-glow))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				railway: {
					orange: 'hsl(var(--railway-orange))',
					green: 'hsl(var(--railway-green))',
					gold: 'hsl(var(--railway-gold))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			backgroundImage: {
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-secondary': 'var(--gradient-secondary)',
				'gradient-hero': 'var(--gradient-hero)'
			},
			boxShadow: {
				'elegant': 'var(--shadow-elegant)',
				'card': 'var(--shadow-card)'
			},
			transitionTimingFunction: {
				'smooth': 'var(--transition-smooth)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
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
				},
				'cyber-train-left': {
					'0%': {
						transform: 'translateX(-150%) scale(0.3) rotateY(15deg)',
						opacity: '0',
						filter: 'blur(2px)'
					},
					'20%': {
						transform: 'translateX(-50vw) scale(0.6) rotateY(5deg)',
						opacity: '0.8',
						filter: 'blur(1px)'
					},
					'50%': {
						transform: 'translateX(20vw) scale(1) rotateY(0deg)',
						opacity: '1',
						filter: 'blur(0px)'
					},
					'80%': {
						transform: 'translateX(80vw) scale(1.3) rotateY(-5deg)',
						opacity: '0.6',
						filter: 'blur(1px)'
					},
					'100%': {
						transform: 'translateX(150%) scale(1.5) rotateY(-15deg)',
						opacity: '0',
						filter: 'blur(3px)'
					}
				},
				'cyber-train-right': {
					'0%': {
						transform: 'translateX(150%) scale(0.3) rotateY(-15deg)',
						opacity: '0',
						filter: 'blur(2px)'
					},
					'20%': {
						transform: 'translateX(50vw) scale(0.6) rotateY(-5deg)',
						opacity: '0.8',
						filter: 'blur(1px)'
					},
					'50%': {
						transform: 'translateX(-20vw) scale(1) rotateY(0deg)',
						opacity: '1',
						filter: 'blur(0px)'
					},
					'80%': {
						transform: 'translateX(-80vw) scale(1.3) rotateY(5deg)',
						opacity: '0.6',
						filter: 'blur(1px)'
					},
					'100%': {
						transform: 'translateX(-150%) scale(1.5) rotateY(15deg)',
						opacity: '0',
						filter: 'blur(3px)'
					}
				},
				'float-particle': {
					'0%, 100%': {
						transform: 'translateY(0px) scale(1)',
						opacity: '0.3'
					},
					'50%': {
						transform: 'translateY(-20px) scale(1.2)',
						opacity: '0.8'
					}
				},
				'pulse-glow': {
					'0%, 100%': {
						transform: 'scale(1)',
						opacity: '0.1'
					},
					'50%': {
						transform: 'scale(1.2)',
						opacity: '0.3'
					}
				},
				'data-stream': {
					'0%': {
						transform: 'translateX(-100%)',
						opacity: '0'
					},
					'50%': {
						opacity: '1'
					},
					'100%': {
						transform: 'translateX(100%)',
						opacity: '0'
					}
				},
				'track-move-1': {
					'0%': {
						transform: 'translateX(-100%) rotateX(10deg)',
						opacity: '0.4'
					},
					'50%': {
						transform: 'translateX(0%) rotateX(5deg)',
						opacity: '0.8'
					},
					'100%': {
						transform: 'translateX(100%) rotateX(10deg)',
						opacity: '0.4'
					}
				},
				'track-move-2': {
					'0%': {
						transform: 'translateX(100%) rotateX(-10deg)',
						opacity: '0.4'
					},
					'50%': {
						transform: 'translateX(0%) rotateX(-5deg)',
						opacity: '0.8'
					},
					'100%': {
						transform: 'translateX(-100%) rotateX(-10deg)',
						opacity: '0.4'
					}
				},
				'track-move-3': {
					'0%': {
						transform: 'translateX(-50%) rotateX(2deg) scale(0.8)',
						opacity: '0.2'
					},
					'50%': {
						transform: 'translateX(0%) rotateX(0deg) scale(1)',
						opacity: '0.5'
					},
					'100%': {
						transform: 'translateX(50%) rotateX(2deg) scale(0.8)',
						opacity: '0.2'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'cyber-train-left': 'cyber-train-left 6s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite',
				'cyber-train-right': 'cyber-train-right 7s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite 1.5s',
				'track-move-1': 'track-move-1 8s ease-in-out infinite',
				'track-move-2': 'track-move-2 10s ease-in-out infinite 2s',
				'track-move-3': 'track-move-3 12s ease-in-out infinite 4s'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
