import { createBrowserRouter } from 'react-router';
import Root from './Root';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import QueryPage from './pages/QueryPage';
import ExplorePage from './pages/ExplorePage';
import SoftwareDetailPage from './pages/SoftwareDetailPage';
import RAGToolPage from './pages/RAGToolPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: 'login', Component: LoginPage },
      { path: 'signup', Component: SignupPage },
      {
        path: 'dashboard',
        element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
      },
      {
        path: 'query',
        element: <ProtectedRoute><QueryPage /></ProtectedRoute>,
      },
      {
        path: 'explore',
        element: <ProtectedRoute><ExplorePage /></ProtectedRoute>,
      },
      {
        path: 'software/:id',
        element: <ProtectedRoute><SoftwareDetailPage /></ProtectedRoute>,
      },
      {
        path: 'software/rag',
        element: <ProtectedRoute><RAGToolPage /></ProtectedRoute>,
      },
      {
        path: 'profile',
        element: <ProtectedRoute><ProfilePage /></ProtectedRoute>,
      },
      {
        path: 'settings',
        element: <ProtectedRoute><SettingsPage /></ProtectedRoute>,
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);