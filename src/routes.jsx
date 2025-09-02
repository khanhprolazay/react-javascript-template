import { Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import LoadingSpinner from '@/components/loading-spinner';

const Root = lazy(() => import('@/components/root'));
const AdminLayout = lazy(() => import('@/components/admin-layout'));
const NotFound = lazy(() => import('@/pages/not-found'));

// Import feature routes - exactly like Keycloak does
import dashboardRoutes from './dashboard/routes';
import usersRoutes from './users/routes';
import clientsRoutes from './clients/routes';
import settingsRoutes from './settings/routes';

/**
 * Merged routes from all features - following Keycloak's pattern
 * @type {import('@/types/routes').AppRouteObject[]}
 */
export const routes = [
  {
    path: '/',
    element: <Navigate to="/admin" replace />
  },
  {
    path: '/admin',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <AdminLayout />
      </Suspense>
    ),
    handle: {
      access: ['admin', 'user-manager', 'client-manager']
    },
    children: [
      {
        index: true,
        element: <Navigate to='dashboard' replace />
      },
      ...dashboardRoutes,
      ...usersRoutes,
      ...clientsRoutes,
      ...settingsRoutes,
    ]
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <NotFound />
      </Suspense>
    )
  }
];

/**
 * Root route configuration - following Keycloak's pattern
 */
export const RootRoute = {
  path: '/',
  element: (
    <Suspense fallback={<LoadingSpinner />}>
      <Root />
    </Suspense>
  ),
  children: routes,
};