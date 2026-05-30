/**
 * App Component
 * 
 * Root component of the NoteFlow application.
 * Manages the dark/light theme toggle and wraps the app
 * with ToastContainer for notifications.
 * 
 * Uses useLocalStorage to persist the theme preference.
 */
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/styles/index.css';
import './assets/styles/components.css';
import './assets/styles/animations.css';
import useLocalStorage from './hooks/useLocalStorage';
import Dashboard from './pages/Dashboard';

function App() {
  // Persist dark mode preference in localStorage
  const [darkMode, setDarkMode] = useLocalStorage('noteflow-darkmode', false);

  // Apply Bootstrap dark theme attribute to HTML element
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-bs-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  /**
   * Toggle between dark and light themes
   */
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <>
      {/* Main Dashboard */}
      <Dashboard darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Toast Notification Container */}
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={darkMode ? 'dark' : 'light'}
      />
    </>
  );
}

export default App;
