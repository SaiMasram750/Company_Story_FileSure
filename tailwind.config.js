/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        primary: {
          50: '#F5ECF7',
          600: '#A65BB5',
          700: '#91499F',
        },
        // Neutrals
        page: '#FAFAFA',
        card: '#FFFFFF',
        text: {
          primary: '#243447',
          secondary: '#73777F',
        },
        border: '#E5E5E5',
        // Status colors
        success: {
          50: '#EAF6EF',
          600: '#23845B',
        },
        warning: {
          50: '#FFF5EA',
          600: '#B77932',
        },
        critical: {
          50: '#FCEEEE',
          600: '#C74747',
        },
      },
      backgroundColor: {
        page: '#FAFAFA',
        card: '#FFFFFF',
      },
      textColor: {
        primary: '#243447',
        secondary: '#73777F',
      },
      borderColor: {
        default: '#E5E5E5',
      },
      spacing: {
        'section': '2rem',
        'card': '1.5rem',
      },
      borderRadius: {
        'card': '0.75rem',
        'button': '0.5rem',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(36, 52, 71, 0.08)',
        'card-hover': '0 4px 6px rgba(36, 52, 71, 0.1)',
      },
    },
  },
  plugins: [],
}
