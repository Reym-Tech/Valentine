/**
 * ROOT APPLICATION COMPONENT
 * 
 * The App component is the entry point of our React application.
 * It sets up the overall structure and layout that wraps all pages/views.
 * 
 * In a larger application, this might also include:
 * - Navigation
 * - Global error boundary
 * - Theme provider
 * - Authentication context
 */

import { Gallery } from '@views/Gallery';

/**
 * App Component
 * 
 * This is the root component rendered into the DOM.
 * Everything else is a child of this component.
 */
function App() {
  return (
    /**
     * React Fragment: Empty wrapper that doesn't create a DOM element
     * 
     * Used when you need to return multiple elements without adding
     * an extra wrapper div.
     */
    <>
      <Gallery />
    </>
  );
}

export default App;
