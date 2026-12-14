/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fbf7f4',
          100: '#f4e6dd',
          200: '#ebd6c8',
        },

        sage: {
          50: '#f1f7f5',
          100: '#dfede8',
          200: '#bfdacf',
          400: '#78a594',
          600: '#2d6a56',
          700: '#1f5947',
          800: '#174638',
        },

        coral: {
          500: '#eb6c44',
          600: '#e15e35',
          700: '#cb4d26',
        },

        brand: {
          50: '#f1f7f5',
          100: '#dfede8',
          200: '#bfdacf',
          500: '#2d6a56',
          600: '#1f5947',
          700: '#174638',
        },

        // Theme colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        muted: "var(--muted)",
        border: "var(--border)",
      },

      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
    },
  },

  plugins: [],
};
