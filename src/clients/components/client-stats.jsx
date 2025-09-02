import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const ClientStats = ({ clients = [] }) => (
  <Card>
    <CardHeader>
      <CardTitle>Client Statistics</CardTitle>
      <CardDescription>Overview of client usage and status</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="grid gap-4 md:grid-cols-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{clients.length}</div>
          <div className="text-sm text-muted-foreground">Total Clients</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {clients.filter(c => c.status === 'enabled').length}
          </div>
          <div className="text-sm text-muted-foreground">Enabled</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {clients.filter(c => c.type === 'public').length}
          </div>
          <div className="text-sm text-muted-foreground">Public</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {clients.filter(c => c.type === 'confidential').length}
          </div>
          <div className="text-sm text-muted-foreground">Confidential</div>
        </div>
      </div>
    </CardContent>
  </Card>
);