/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#FAF7F2',
        oat: '#F2ECE2',
        sand: '#E6DDD1',
        ink: '#231F1B',
        taupe: '#685E54',
        sage: {
          50: '#F1F5F2',
          100: '#E3EBE5',
          200: '#C6D6CA',
          300: '#9EB8A5',
          400: '#74947D',
          500: '#4F6B5B',
          600: '#3F574A',
          700: '#31443A',
        },
        clay: {
          50: '#FBF3EE',
          100: '#F5E4DA',
          200: '#EBC8B3',
          400: '#C98463',
          500: '#B86F4E',
          600: '#9B5A3D',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(35, 31, 27, 0.08)',
        card: '0 4px 20px -8px rgba(35, 31, 27, 0.07)',
        lift: '0 18px 40px -16px rgba(35, 31, 27, 0.14)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
