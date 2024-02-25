import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'backgroundMain': '#F9F3EE',
        'primaryPink': '#FFC3B0',
        'titleGreen': '#C3E991',
        'selectBlue': '#7B31F5',
        'selectSecondary': '#BD98FA',
      },
      zIndex: {
        '-1': '-1',
      },
    },
  },
  plugins: [],
};
export default config;
