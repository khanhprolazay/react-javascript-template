import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Eye, Settings } from 'lucide-react';

const StatusBadge = ({ status }) => (
  <Badge variant={status === 'enabled' ? 'default' : 'secondary'}>
    {status}
  </Badge>
);

const TypeBadge = ({ type }) => (
  <Badge variant={type === 'confidential' ? 'destructive' : 'outline'}>
    {type}
  </Badge>
);

export const ClientCard = ({ client }) => (
  <Card className="relative">
    <CardHeader className="pb-3">
      <div className="flex items-center justify-between">
        <Shield className="h-6 w-6 text-primary" />
        <div className="flex space-x-2">
          <TypeBadge type={client.type} />
          <StatusBadge status={client.status} />
        </div>
      </div>
      <CardTitle className="text-lg">{client.name}</CardTitle>
      <CardDescription>
        Client ID: <code className="text-xs">{client.clientId}</code>
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {client.description}
      </p>
      
      <div className="text-xs text-muted-foreground">
        Last access: {client.lastAccess}
      </div>

      <div className="flex space-x-2">
        <Button size="sm" variant="outline" className="flex-1">
          <Eye className="h-3 w-3 mr-1" />
          View
        </Button>
        <Button size="sm" variant="outline" className="flex-1">
          <Settings className="h-3 w-3 mr-1" />
          Edit
        </Button>
      </div>
    </CardContent>
  </Card>
);