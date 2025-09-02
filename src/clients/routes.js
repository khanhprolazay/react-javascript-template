import { lazy } from 'react';
import { BookOpen } from 'lucide-react';

const Clients = lazy(() => import('./clients'));
const CreateClient = lazy(() => import('./create-client'));

/**
 * Clients feature routes
 * @type {import('@/types/routes').AppRouteObject[]}
 */
const clientsRoutes = [
  {
    path: 'clients',
    element: <Clients />,
    handle: {
      access: ['admin', 'client-manager'],
      breadcrumb: () => 'Clients',
      sidebar: {
        title: 'Clients',
        icon: BookOpen,
        order: 3,
        items: [
          {
            title: 'List',
            url: '/admin/clients'
          }
        ]
      }
    }
  },
  {
    path: 'clients/create',
    element: <CreateClient />,
    handle: {
      access: ['admin', 'client-manager'],
      breadcrumb: () => 'Create Client',
      sidebar: {
        title: 'Create',
        parentPath: 'clients',
        url: '/admin/clients/create'
      }
    }
  }
];

export default clientsRoutes;