import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Save, Shield } from 'lucide-react';
import { toast } from 'sonner';

const SecuritySettings = () => {
  const handleSave = () => {
    toast.success('Security settings saved successfully!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Security Settings
        </CardTitle>
        <CardDescription>
          Configure authentication and security policies
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
            <Input
              id="sessionTimeout"
              type="number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
            <Input
              id="passwordMinLength"
              type="number"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Require Two-Factor Authentication</Label>
              <div className="text-sm text-muted-foreground">
                Force all users to enable 2FA
              </div>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Allow Password Reset</Label>
              <div className="text-sm text-muted-foreground">
                Users can reset their own passwords
              </div>
            </div>
            <Switch />
          </div>
        </div>

        <Button className="w-full">
          <Save className="mr-2 h-4 w-4" />
          Save Security Settings
        </Button>
      </CardContent>
    </Card>
  );
};

export default SecuritySettings;