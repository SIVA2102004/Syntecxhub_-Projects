import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar/Navbar';
import Dashboard from './pages/Dashboard/Dashboard';
import './styles/app.css';

/**
 * Root application component.
 * Provides theme context and global layout.
 */
const App = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="app-root">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <Dashboard />

      {/* Global toast notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme={isDark ? 'dark' : 'light'}
        toastStyle={{
          borderRadius: '10px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
        }}
      />
    </div>
  );
};

export default App;
