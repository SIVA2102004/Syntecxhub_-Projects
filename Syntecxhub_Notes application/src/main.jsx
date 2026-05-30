/**
 * Main Entry Point
 * 
 * Vite React application entry point.
 * Renders the App component into the DOM.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Mount React app to the root DOM element
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
