# Router System Documentation

This document explains the router system architecture, how routes are configured, and how to add new routes to the application.

## Architecture Overview

The router system follows a modular, feature-based approach inspired by Keycloak's architecture:

```
src/
├── routes.jsx                    # Main route configuration
├── dashboard/routes.js          # Dashboard feature routes
├── users/routes.js             # Users feature routes
├── clients/routes.js           # Clients feature routes
├── settings/routes.js          # Settings feature routes
└── shared/
    ├── components/
    │   ├── app-sidebar.jsx     # Auto-generated sidebar
    │   └── loading-spinner.jsx # Suspense fallback
    └── utils/
        └── route-to-sidebar.js # Route-to-sidebar transformation
```

## Key Features

- **Lazy Loading**: All route components are lazy-loaded for optimal performance
- **Auto-Generated Sidebar**: Navigation items are automatically generated from route definitions
- **Feature-Based Organization**: Routes are organized by feature modules
- **Type Safety**: Full TypeScript support with route type definitions
- **Access Control**: Built-in permission handling
- **Breadcrumb Support**: Automatic breadcrumb generation

## Route Structure

### Main Route Configuration (`src/routes.jsx`)

```jsx
import { Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import LoadingSpinner from '@/components/loading-spinner';

// Lazy-loaded layout components
const Root = lazy(() => import('@/components/root'));
const AdminLayout = lazy(() => import('@/components/admin-layout'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Import feature routes
import dashboardRoutes from './dashboard/routes';
import usersRoutes from './users/routes';
import clientsRoutes from './clients/routes';
import settingsRoutes from './settings/routes';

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

export const RootRoute = {
  path: '/',
  element: (
    <Suspense fallback={<LoadingSpinner />}>
      <Root />
    </Suspense>
  ),
  children: routes,
};
```

### Feature Route Configuration

Each feature has its own route file (e.g., `src/dashboard/routes.js`):

```jsx
import { lazy } from 'react';
import { SquareTerminal } from 'lucide-react';

const Dashboard = lazy(() => import('./dashboard'));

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
```

## Route Handle Properties

The `handle` property in route objects supports several configuration options:

### Core Properties
- **`breadcrumb`**: Function that returns breadcrumb text
- **`access`**: Array of roles/permissions required to access the route

### Sidebar Properties
- **`sidebar.title`**: Display name in the sidebar
- **`sidebar.icon`**: Lucide React icon component
- **`sidebar.order`**: Sort order for main navigation items (lower numbers first)
- **`sidebar.items`**: Array of sub-navigation items
- **`sidebar.parentPath`**: For child routes, specifies the parent route path
- **`sidebar.url`**: Custom URL (optional, defaults to route path)

## How to Add New Routes

### Step 1: Create Your Component

First, create your component and ensure it exports as default:

```jsx
// src/products/product-list.jsx
export default function ProductList() {
  return (
    <div>
      <h1>Product List</h1>
      {/* Your component content */}
    </div>
  );
}
```

### Step 2: Create Feature Route File

Create a new route file for your feature:

```jsx
// src/products/routes.js
import { lazy } from 'react';
import { Package } from 'lucide-react';

const ProductList = lazy(() => import('./product-list'));
const CreateProduct = lazy(() => import('./create-product'));

const productsRoutes = [
  {
    path: 'products',
    element: <ProductList />,
    handle: {
      access: ['admin', 'product-manager'],
      breadcrumb: () => 'Products',
      sidebar: {
        title: 'Products',
        icon: Package,
        order: 3,
        items: [
          {
            title: 'List',
            url: '/admin/products'
          }
        ]
      }
    }
  },
  {
    path: 'products/create',
    element: <CreateProduct />,
    handle: {
      access: ['admin', 'product-manager'],
      breadcrumb: () => 'Create Product',
      sidebar: {
        title: 'Create',
        parentPath: 'products',
        url: '/admin/products/create'
      }
    }
  }
];

export default productsRoutes;
```

### Step 3: Register Routes

Add your routes to the main configuration:

```jsx
// src/routes.jsx
import productsRoutes from './products/routes';

export const routes = [
  // ... existing routes
  {
    path: '/admin',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <AdminLayout />
      </Suspense>
    ),
    children: [
      // ... existing children
      ...productsRoutes, // Add your routes here
    ]
  }
];
```

### Step 4: Update Sidebar

Add your routes to the sidebar configuration:

```jsx
// src/shared/components/app-sidebar.jsx
import productsRoutes from '../../products/routes';

const allRoutes = [
  ...dashboardRoutes,
  ...usersRoutes,
  ...clientsRoutes,
  ...settingsRoutes,
  ...productsRoutes, // Add your routes here
];
```

## Advanced Patterns

### Nested Routes with Children

For complex features with nested routing:

```jsx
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
          { title: 'General', url: '/admin/settings/general' },
          { title: 'Security', url: '/admin/settings/security' },
          // ... more items
        ]
      }
    },
    children: [
      { index: true, element: <Navigate to="general" replace /> },
      { path: 'general', element: <GeneralSettings /> },
      { path: 'security', element: <SecuritySettings /> },
      // ... more children
    ]
  }
];
```

### Route-Specific Access Control

Use the `access` property for role-based access control:

```jsx
{
  path: 'admin-only',
  element: <AdminOnlyPage />,
  handle: {
    access: ['admin'], // Only admins can access
    breadcrumb: () => 'Admin Panel'
  }
}
```

### Custom URLs for Sidebar Items

Override the default URL generation:

```jsx
{
  path: 'complex-path/:id/edit',
  element: <EditForm />,
  handle: {
    sidebar: {
      title: 'Edit',
      url: '/admin/items/edit', // Custom URL for sidebar
      parentPath: 'items'
    }
  }
}
```

## Best Practices

1. **Feature-Based Organization**: Keep routes organized by feature modules
2. **Lazy Loading**: Always use `React.lazy()` for route components
3. **Default Exports**: Ensure components use default exports for lazy loading
4. **Consistent Naming**: Use consistent naming patterns for route files
5. **Icon Consistency**: Use Lucide React icons for sidebar consistency
6. **Order Management**: Use the `order` property to control sidebar item sequence
7. **Access Control**: Always define access permissions for protected routes

## Troubleshooting

### Component Not Loading
- Ensure the component uses `export default`
- Check that the import path in the lazy() call is correct
- Verify the component file exists and is named correctly

### Sidebar Not Updating
- Make sure you've added the routes to `allRoutes` in `app-sidebar.jsx`
- Check that the `sidebar` property is correctly defined in the route handle
- Verify the `order` property is set for proper positioning

### Build Errors
- Run `npm run build` to check for TypeScript or build errors
- Ensure all imports are correct and files exist
- Check that lazy imports match the actual export structure

## Examples

See the existing feature modules for complete examples:
- Simple route: `src/dashboard/routes.js`
- Routes with sub-items: `src/users/routes.js`
- Nested routes: `src/settings/routes.js`

This router system provides a scalable, maintainable approach to routing that automatically keeps navigation in sync with your application structure.