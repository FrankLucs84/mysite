import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          50:  '#f3f6f4',
          100: '#dde7df',
          200: '#bdcfc1',
          300: '#90ac98',
          400: '#678875',
          500: '#4b6e5a',
          600: '#365847',
          700: '#29483a',
          800: '#1d382d',
          900: '#12271f',
        },
        'accent': '#dfff00',
      }
    },
  },
  plugins: [],
}
export default config
