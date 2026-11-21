import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { ToastProvider } from '../components/ui/Toast';
import { authService } from '../features/auth/authService';

export const App: React.FC = () => {
  useEffect(() => {
    // Demo hisobni boshlang'ich kiritish (hakamlar uchun)
    authService.initDemoAccount().catch(console.error);
  }, []);

  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
};

export default App;
