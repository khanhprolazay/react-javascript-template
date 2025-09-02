import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const SystemStatus = () => (
  <Card>
    <CardHeader>
      <CardTitle>System Status</CardTitle>
      <CardDescription>Current system performance metrics</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {[
          { service: 'Authentication Service', status: 'Operational', color: 'bg-green-500' },
          { service: 'User Management', status: 'Operational', color: 'bg-green-500' },
          { service: 'Database', status: 'Operational', color: 'bg-green-500' },
          { service: 'API Gateway', status: 'Degraded Performance', color: 'bg-yellow-500' }
        ].map((service, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className={`w-2 h-2 rounded-full ${service.color}`}></div>
            <div className="flex-1">
              <p className="text-sm font-medium">{service.service}</p>
              <p className="text-xs text-muted-foreground">{service.status}</p>
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);