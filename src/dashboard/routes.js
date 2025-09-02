import { lazy } from 'react';
import { SquareTerminal } from 'lucide-react';

const Dashboard = lazy(() => import('./dashboard'));

/**
 * Dashboard feature routes
 * @type {import('@/types/routes').AppRouteObject[]}
 */
const dashboardRoutes = [
  {
    index: true,
    element: <Dashboard />,
    path: 'dashboard',
    handle: {
      breadcrumb: () => 'Dashboard',
      sidebar: {
        title: 'Dashboard',
        icon: SquareTerminal,
        order: 1
      }
    }
  }
];

export default dashboardRoutes;