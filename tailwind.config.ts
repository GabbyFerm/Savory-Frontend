import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#81BAB4',      // Soft teal. For borders and light backgrounds, not for text
        secondary: '#FBD180',    // Warm peach
        dark: '#32324D',         // Dark navy
        darkTeal: '#33605B',     // Dark teal. Dark enough for light text on it, and as text on the light colors
        light: '#F5F5F5',        // Light gray. For text on dark teal
        page: '#FBFAF7',         // Warm white. The background of the pages
        ink: '#26302E',          // Almost black. For titles and text
        muted: '#5A6663',        // Gray-green. For text that matters less
        line: '#E4E1DA',         // Thin lines between things
        control: '#7C8986',      // The edge of checkboxes and search fields, which must be easy to see
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config