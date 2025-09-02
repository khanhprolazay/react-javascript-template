import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { ClientCard } from './components/client-card';
import { ClientStats } from './components/client-stats';

const mockClients = [
  {
    id: 1,
    name: 'Web Application',
    clientId: 'web-app',
    type: 'public',
    status: 'enabled',
    lastAccess: '2024-01-15',
    description: 'Main web application client'
  },
  {
    id: 2,
    name: 'Mobile App',
    clientId: 'mobile-app',
    type: 'public',
    status: 'enabled',
    lastAccess: '2024-01-14',
    description: 'iOS and Android mobile application'
  },
  {
    id: 3,
    name: 'API Service',
    clientId: 'api-service',
    type: 'confidential',
    status: 'enabled',
    lastAccess: '2024-01-13',
    description: 'Backend API service client'
  },
  {
    id: 4,
    name: 'Legacy System',
    clientId: 'legacy-sys',
    type: 'confidential',
    status: 'disabled',
    lastAccess: '2024-01-01',
    description: 'Legacy system integration'
  },
];

const Clients = () => {
  const { data: clients, isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockClients;
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clients</h1>
          <p className="text-muted-foreground">
            Manage application clients and their configurations
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/clients/create">
            <Plus className="mr-2 h-4 w-4" />
            Add Client
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {clients?.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>

      <ClientStats clients={clients} />
    </div>
  );
};

export default Clients;