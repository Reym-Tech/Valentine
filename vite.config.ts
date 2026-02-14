import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Vite Configuration
 * 
 * Vite is a fast build tool and dev server. It provides:
 * - Hot Module Replacement (HMR) for instant feedback during development
 * - Optimized production builds
 * - Plugin support for React and other frameworks
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    /**
     * Path aliases allow us to import files using clean paths instead of relative paths.
     * Instead of: import Button from '../../../components/Button'
     * We can use: import Button from '@components/Button'
     * 
     * This keeps imports clean and makes refactoring easier.
     */
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/presentation/components'),
      '@views': path.resolve(__dirname, './src/presentation/views'),
      '@controllers': path.resolve(__dirname, './src/application/controllers'),
      '@models': path.resolve(__dirname, './src/domain/models'),
      '@utils': path.resolve(__dirname, './src/infrastructure/utils'),
      '@hooks': path.resolve(__dirname, './src/infrastructure/hooks'),
    },
  },
  server: {
    /**
     * Port configuration for development server
     * Accessible at http://localhost:5173
     */
    port: 5173,
    /**
     * Automatically open browser when dev server starts
     */
    open: false,
  },
});
