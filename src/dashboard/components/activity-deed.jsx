import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const ActivityFeed = () => (
  <Card>
    <CardHeader>
      <CardTitle>Recent Activity</CardTitle>
      <CardDescription>Latest system events and user actions</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {[
          { action: 'User login', user: 'john.doe@example.com', time: '2 minutes ago' },
          { action: 'Client updated', user: 'admin@example.com', time: '5 minutes ago' },
          { action: 'New user created', user: 'admin@example.com', time: '10 minutes ago' },
          { action: 'Settings changed', user: 'admin@example.com', time: '15 minutes ago' }
        ].map((activity, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{activity.action}</p>
              <p className="text-xs text-muted-foreground">{activity.user}</p>
            </div>
            <div className="text-xs text-muted-foreground">{activity.time}</div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);