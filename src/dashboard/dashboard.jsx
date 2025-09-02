import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Shield, BarChart3, Activity } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { StatCard } from './components/stat-card';
import { ActivityFeed } from './components/activity-deed';
import { SystemStatus } from './components/system-status';

export const Dashboard = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        totalUsers: 1234,
        activeClients: 56,
        totalSessions: 8902,
        systemHealth: 99.9
      };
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
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin console. Here's what's happening today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers?.toLocaleString() || '0'}
          description="from last month"
          icon={Users}
          trend={12}
        />
        <StatCard
          title="Active Clients"
          value={stats?.activeClients || '0'}
          description="from last month"
          icon={Shield}
          trend={8}
        />
        <StatCard
          title="Total Sessions"
          value={stats?.totalSessions?.toLocaleString() || '0'}
          description="from last month"
          icon={Activity}
          trend={-2}
        />
        <StatCard
          title="System Health"
          value={`${stats?.systemHealth || 0}%`}
          description="uptime"
          icon={BarChart3}
          trend={0.1}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ActivityFeed />
        <SystemStatus />
      </div>
    </div>
  );
};

export default Dashboard;