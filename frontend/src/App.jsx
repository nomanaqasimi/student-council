import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <PortalProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </PortalProvider>
    </BrowserRouter>
  );
}

export default App;
