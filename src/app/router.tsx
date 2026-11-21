import { createBrowserRouter } from 'react-router-dom';
import { Landing } from '../pages/Landing';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Dashboard } from '../pages/Dashboard';
import { CaseBrief } from '../pages/CaseBrief';
import { CourtWrapper } from '../pages/CourtWrapper';
import { Result } from '../pages/Result';
import { Profile } from '../pages/Profile';
import { Leaderboard } from '../pages/Leaderboard';
import { NotFound } from '../pages/NotFound';
import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/case/:id',
    element: (
      <ProtectedRoute>
        <CaseBrief />
      </ProtectedRoute>
    ),
  },
  {
    path: '/court/:caseId',
    element: (
      <ProtectedRoute>
        <CourtWrapper />
      </ProtectedRoute>
    ),
  },
  {
    path: '/result/:caseId',
    element: (
      <ProtectedRoute>
        <Result />
      </ProtectedRoute>
    ),
  },
  {
    path: '/profile',
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: '/leaderboard',
    element: <Leaderboard />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
