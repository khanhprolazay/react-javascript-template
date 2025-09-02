import { lazy } from 'react';
import { Settings2 } from 'lucide-react';

const AppearanceSettings = lazy(() => import('./components/appearance-settings'));
const GeneralSettings = lazy(() => import('./components/general-settings'));
const NotificationSettings = lazy(() => import('./components/notification-settings'));
const SecuritySettings = lazy(() => import('./components/security-settings'));
const SystemSettings = lazy(() => import('./components/system-settings'));
const Settings = lazy(() => import('./settings'));
import { Navigate } from 'react-router-dom';

/**
 * Settings feature routes
 * @type {import('@/types/routes').AppRouteObject[]}
 */
const settingsRoutes = [
  {
    path: 'settings',
    element: <Settings />,
    handle: {
      access: ['admin'],
      breadcrumb: () => 'Settings',
      sidebar: {
        title: 'Settings',
        icon: Settings2,
        order: 4,
        items: [
          {
            title: 'General',
            url: '/admin/settings/general'
          },
          {
            title: 'Security',
            url: '/admin/settings/security'
          },
          {
            title: 'Notifications',
            url: '/admin/settings/notifications'
          },
          {
            title: 'Appearance',
            url: '/admin/settings/appearance'
          },
          {
            title: 'System',
            url: '/admin/settings/system'
          }
        ]
      }
    },
    children: [
      { 
        index: true, 
        element: <Navigate to="general" replace /> 
      },
      {
        path: 'general',
        element: <GeneralSettings />
      },
      {
        path: 'security',
        element: <SecuritySettings />
      },
      {
        path: 'notifications',
        element: <NotificationSettings />
      },
      {
        path: 'appearance',
        element: <AppearanceSettings />
      },
      {
        path: 'system',
        element: <SystemSettings />
      },
    ]
  },
];

export default settingsRoutes;