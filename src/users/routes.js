import { lazy } from 'react';
import { Bot } from 'lucide-react';

const Users = lazy(() => import('./users'));
const CreateUser = lazy(() => import('./create-user'));

/**
 * Users feature routes
 * @type {import('@/types/routes').AppRouteObject[]}
 */
const usersRoutes = [
  {
    path: 'users/*',
    element: <Users />,
    handle: {
      access: ['admin', 'user-manager'],
      breadcrumb: () => 'Users',
      sidebar: {
        title: 'Users',
        icon: Bot,
        order: 2,
        items: [
          {
            title: 'List',
            url: '/admin/users'
          }
        ]
      }
    }
  },
  {
    path: 'users/create',
    element: <CreateUser />,
    handle: {
      access: ['admin', 'user-manager'],
      breadcrumb: () => 'Create User',
      sidebar: {
        title: 'Create',
        parentPath: 'users/*',
        url: '/admin/users/create'
      }
    }
  }
];

export default usersRoutes;