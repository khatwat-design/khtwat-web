import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['var(--font-cairo)', 'sans-serif'],
      },
      colors: {
        orange: {
          DEFAULT: '#ea580c',
          hover: '#c2410c',
          light: 'rgba(234, 88, 12, 0.12)',
        },
        gold: '#ea580c',
      },
    },
  },
  plugins: [],
};

export default config;
