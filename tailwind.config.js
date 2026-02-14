/**
 * Tailwind CSS Configuration
 * 
 * Tailwind is a utility-first CSS framework that lets us build responsive designs
 * using pre-built classes instead of writing custom CSS.
 * 
 * Key concepts:
 * - Utility classes: sm:, md:, lg: prefixes for responsive breakpoints
 * - Mobile-first approach: default styles are for mobile, then override for larger screens
 * - Dark mode: Optional dark: prefix for dark theme styling
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    /**
     * Content paths tell Tailwind which files to scan for class names.
     * Tailwind will look for any classes used in these files and include
     * only the CSS for classes that exist.
     */
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /**
       * Custom colors extended beyond Tailwind's default palette
       * These can be used with classes like: bg-burgundy-600, text-rose-500
       */
      colors: {
        burgundy: {
          50: '#fdf8f7',
          600: '#8b3a3a',
          800: '#5c2424',
        },
      },
      /**
       * Animation configurations for entrance effects and interactive elements
       */
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in-out',
        slideUp: 'slideUp 0.6s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      /**
       * Keyframes define the animation states
       * @keyframes defines how properties change over animation duration
       */
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
};
