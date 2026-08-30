/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-container": "#a7d8f0",
        "tertiary-container": "#96d9ff",
        "on-tertiary-fixed-variant": "#004d68",
        "on-secondary-fixed": "#181c1e",
        "on-background": "#191c1d",
        "error": "#ba1a1a",
        "surface-variant": "#e0e3e4",
        "on-secondary-container": "#5f6365",
        "secondary-fixed-dim": "#c4c7c9",
        "outline": "#71787c",
        "on-primary": "#ffffff",
        "primary-fixed": "#bde9ff",
        "surface-container-lowest": "#ffffff",
        "tertiary": "#006689",
        "on-primary-container": "#2d5f74",
        "primary": "#336479",
        "on-secondary": "#ffffff",
        "background": "#f8fafb",
        "surface-tint": "#336479",
        "surface-container-highest": "#e0e3e4",
        "inverse-primary": "#9dcde5",
        "on-tertiary-fixed": "#001e2c",
        "inverse-on-surface": "#eff1f2",
        "surface-dim": "#d8dadb",
        "surface-container-high": "#e6e8e9",
        "error-container": "#ffdad6",
        "tertiary-fixed-dim": "#78d1ff",
        "surface-bright": "#f8fafb",
        "on-tertiary-container": "#006081",
        "secondary": "#5b5f61",
        "tertiary-fixed": "#c2e8ff",
        "on-primary-fixed-variant": "#164c60",
        "on-error": "#ffffff",
        "on-surface-variant": "#41484c",
        "on-surface": "#191c1d",
        "secondary-container": "#dde0e2",
        "on-primary-fixed": "#001f2a",
        "outline-variant": "#c0c7cc",
        "inverse-surface": "#2d3132",
        "on-secondary-fixed-variant": "#434749",
        "surface-container-low": "#f2f4f5",
        "secondary-fixed": "#e0e3e5",
        "surface-container": "#eceeef",
        "on-tertiary": "#ffffff",
        "on-error-container": "#93000a",
        "surface": "#f8fafb",
        "primary-fixed-dim": "#9dcde5"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "20px",
        "unit": "4px",
        "container-padding": "32px",
        "lg": "24px",
        "sm": "8px",
        "xs": "4px",
        "xl": "40px",
        "md": "16px"
      },
      fontFamily: {
        "caption": ["Manrope", "sans-serif"],
        "h1-mobile": ["Manrope", "sans-serif"],
        "section-title": ["Manrope", "sans-serif"],
        "h1": ["Manrope", "sans-serif"],
        "body": ["Manrope", "sans-serif"]
      },
      fontSize: {
        "caption": ["13px", { "lineHeight": "18px", "fontWeight": "400" }],
        "h1-mobile": ["22px", { "lineHeight": "28px", "fontWeight": "600" }],
        "section-title": ["18px", { "lineHeight": "24px", "fontWeight": "600" }],
        "h1": ["26px", { "lineHeight": "34px", "letterSpacing": "-0.02em", "fontWeight": "600" }],
        "body": ["15px", { "lineHeight": "22px", "fontWeight": "400" }]
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards'
      }
    },
  },
  plugins: [],
}
