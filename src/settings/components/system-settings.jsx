import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, Database } from 'lucide-react';
import { toast } from 'sonner';

const SystemSettings = () => {
  const handleSave = () => {
    toast.success('System settings saved successfully!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          System Settings
        </CardTitle>
        <CardDescription>
          Configure system limits and maintenance settings
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="maxUsers">Maximum Users</Label>
            <Input
              id="maxUsers"
              type="number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logRetention">Log Retention (days)</Label>
            <Input
              id="logRetention"
              type="number"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="backupFrequency">Backup Frequency</Label>
          <Select defaultValue='daily'>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hourly">Hourly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button className="w-full">
          <Save className="mr-2 h-4 w-4" />
          Save System Settings
        </Button>
      </CardContent>
    </Card>
  );
};

export default SystemSettings;