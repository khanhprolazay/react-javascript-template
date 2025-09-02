/**
 * Transforms route definitions to sidebar items
 * @param {Array} routes - Array of route objects
 * @param {string} basePath - Base path to prepend to URLs (e.g., '/admin')
 * @returns {Array} Array of sidebar items
 */
export function routesToSidebarItems(routes, basePath = '') {
  const sidebarItems = [];
  const childItems = [];

  // First pass: collect main items and child items separately
  routes.forEach(route => {
    if (route.handle?.sidebar) {
      const { sidebar } = route.handle;
      
      if (sidebar.parentPath) {
        // This is a child item
        childItems.push({
          ...sidebar,
          parentPath: sidebar.parentPath,
          url: sidebar.url || `${basePath}/${route.path}`
        });
      } else {
        // This is a main item
        const mainItem = {
          title: sidebar.title,
          url: sidebar.url || `${basePath}/${route.path}`,
          icon: sidebar.icon,
          order: sidebar.order || 999,
          items: sidebar.items || []
        };
        
        sidebarItems.push(mainItem);
      }
    }
  });

  // Second pass: merge child items into their parents
  childItems.forEach(childItem => {
    const parentItem = sidebarItems.find(item => 
      routes.some(route => 
        route.path === childItem.parentPath && 
        route.handle?.sidebar?.title === item.title
      )
    );
    
    if (parentItem) {
      if (!parentItem.items) {
        parentItem.items = [];
      }
      parentItem.items.push({
        title: childItem.title,
        url: childItem.url
      });
    }
  });

  // Sort by order
  sidebarItems.sort((a, b) => (a.order || 999) - (b.order || 999));

  return sidebarItems;
}

/**
 * Flattens nested routes and extracts sidebar items
 * @param {Array} routes - Array of route objects (can be nested)
 * @param {string} basePath - Base path to prepend to URLs
 * @returns {Array} Array of sidebar items
 */
export function extractSidebarItems(routes, basePath = '') {
  const flattenedRoutes = [];

  function flattenRoutes(routeArray, currentPath = '') {
    routeArray.forEach(route => {
      if (route.children) {
        // For routes with children, add the parent route first
        flattenedRoutes.push({
          ...route,
          path: currentPath ? `${currentPath}/${route.path}` : route.path
        });
        // Then recursively process children
        flattenRoutes(route.children, currentPath ? `${currentPath}/${route.path}` : route.path);
      } else {
        flattenedRoutes.push({
          ...route,
          path: currentPath ? `${currentPath}/${route.path}` : route.path
        });
      }
    });
  }

  flattenRoutes(routes);
  return routesToSidebarItems(flattenedRoutes, basePath);
}