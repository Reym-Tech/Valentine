/**
 * PostCSS Configuration
 * 
 * PostCSS processes CSS files. We use two plugins:
 * 1. tailwindcss: Generates Tailwind CSS classes
 * 2. autoprefixer: Adds vendor prefixes (-webkit-, -moz-, etc.) for browser compatibility
 */
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
