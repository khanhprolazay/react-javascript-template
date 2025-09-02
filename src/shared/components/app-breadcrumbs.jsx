import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const breadcrumbMap = {
  '/dashboard': 'Dashboard',
  '/users': 'Users',
  '/users/genesis': 'Genesis',
  '/users/explorer': 'Explorer', 
  '/users/quantum': 'Quantum',
  '/clients': 'Clients',
  '/settings': 'Settings',
  '/settings/general': 'General',
  '/settings/team': 'Team',
  '/settings/billing': 'Billing',
  '/settings/limit': 'Limits'
};

export const AppBreadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);
  
  if (pathnames.length <= 1) return null;

  const breadcrumbs = [];
  let currentPath = '';

  pathnames.forEach((pathname, index) => {
    currentPath += `/${pathname}`;
    const isLast = index === pathnames.length - 1;
    const title = breadcrumbMap[currentPath] || pathname.charAt(0).toUpperCase() + pathname.slice(1);

    breadcrumbs.push({
      title,
      href: currentPath,
      isLast
    });
  });

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      <Link 
        to="/dashboard" 
        className="flex items-center hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      
      {breadcrumbs.map((breadcrumb) => (
        <div key={breadcrumb.href} className="flex items-center space-x-1">
          <ChevronRight className="h-4 w-4" />
          {breadcrumb.isLast ? (
            <span className="font-medium text-foreground">
              {breadcrumb.title}
            </span>
          ) : (
            <Link
              to={breadcrumb.href}
              className="hover:text-foreground transition-colors"
            >
              {breadcrumb.title}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};