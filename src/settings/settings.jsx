import { useLocation, Outlet, Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { capitalizeFirst } from '@/lib/utils';

const tabs = ["general", "security", "notifications", "appearance", "system"];
const Settings = () => {
  const { pathname } = useLocation();
  const tab = pathname.split('/').at(-1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure system settings and preferences
        </p>
      </div>

      <Tabs value={tab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          {tabs.map(tabValue => <TabsTrigger key={tabValue} value={tabValue}>
            <Link to={`/admin/settings/${tabValue}`} className='w-full'>
              {capitalizeFirst(tabValue)}
            </Link>
          </TabsTrigger>)}
        </TabsList>
        <Outlet />
      </Tabs>
    </div>
  );
};

export default Settings;