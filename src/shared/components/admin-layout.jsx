import { Outlet } from 'react-router-dom';
import { AppBreadcrumbs } from './app-breadcrumbs';
import { SidebarInset, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { Separator } from './ui/separator';
import { AppSidebar } from './app-sidebar';

const AdminLayout = () => {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <AppBreadcrumbs />
          </div>
        </header>
        <div className="p-4 pt-0">
          <Outlet />
        </div>
      </SidebarInset>
    </>
  );
};

export default AdminLayout;