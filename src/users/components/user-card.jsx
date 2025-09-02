import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';

const StatusBadge = ({ status }) => (
  <Badge variant={status === 'active' ? 'default' : 'secondary'}>
    {status}
  </Badge>
);

const RoleBadge = ({ role }) => {
  const variants = {
    admin: 'destructive',
    moderator: 'default',
    user: 'secondary'
  };
  
  return <Badge variant={variants[role] || 'secondary'}>{role}</Badge>;
};

export const UserCard = ({ user }) => (
  <div className="flex items-center justify-between p-4 border rounded-lg">
    <div className="flex items-center space-x-4">
      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
        <span className="text-sm font-semibold text-primary-foreground">
          {user.name.charAt(0)}
        </span>
      </div>
      <div>
        <p className="font-medium">{user.name}</p>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <RoleBadge role={user.role} />
      <StatusBadge status={user.status} />
      <div className="text-sm text-muted-foreground">
        Last login: {user.lastLogin}
      </div>
      <Button variant="ghost" size="sm">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  </div>
);