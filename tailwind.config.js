/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#111214', // Background principal
          900: '#181A1E', // Background secundário
          850: '#1D1F24', // Cards
          800: '#252830', // Surface elevado / borders
          700: '#323744', // Borders ativas
        },
        electric: {
          500: '#356DFF', // Azul principal
          400: '#5B8CFF', // Azul claro / glow
          300: '#85ACFF', // Cyan highlight
        },
        status: {
          success: '#36C98F',
          warning: '#F0B84B',
          danger: '#F06464',
          purple: '#A855F7',
        },
        text: {
          primary: '#F5F7FA',
          secondary: '#979CA8',
          muted: '#636A79',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Sora', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px rgba(53, 109, 255, 0.25)',
        'glow-blue-sm': '0 0 12px rgba(53, 109, 255, 0.2)',
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.2)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-radial-blue': 'radial-gradient(circle at top right, rgba(53, 109, 255, 0.15), transparent 70%)',
        'gradient-card': 'linear-gradient(135deg, rgba(29, 31, 36, 0.9) 0%, rgba(24, 26, 30, 0.9) 100%)',
        'gradient-electric': 'linear-gradient(135deg, #356DFF 0%, #1D4ED8 100%)',
      }
    },
  },
  plugins: [],
}
