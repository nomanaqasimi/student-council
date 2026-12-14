import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';
import { ThemeProvider } from './context/ThemeContext';

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <PortalProvider>
          <AuthProvider>

            <AppRoutes />

          </AuthProvider>
        </PortalProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
