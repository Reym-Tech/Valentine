/**
 * APPLICATION ENTRY POINT
 * 
 * This is the first JavaScript file that runs in the browser.
 * It imports React and renders the App component into the DOM.
 * 
 * The build process (Vite) starts here and traces all imports,
 * bundling everything into optimized files for production.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/**
 * Render the React application
 * 
 * Steps:
 * 1. ReactDOM.createRoot() - Create a root element for React
 * 2. .render() - Render our App component into that root
 * 3. React.StrictMode - Development wrapper that catches bugs
 * 
 * The root element must exist in the HTML file (see index.html)
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  /**
   * StrictMode is a development tool that:
   * - Highlights potential problems in the app
   * - Runs some checks twice to find side effects
   * - Shows warnings in console
   * 
   * It's only active in development, not in production builds.
   */
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
