import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Shield } from 'lucide-react';
import { toast } from 'sonner';

const GeneralSettings = () => {
  const handleSave = () => {
    toast.success('General settings saved successfully!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          General Configuration
        </CardTitle>
        <CardDescription>
          Basic application settings and configuration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="siteName">Site Name</Label>
            <Input
              id="siteName"
              value="abc"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="siteUrl">Site URL</Label>
            <Input
              id="siteUrl"
              value="test.com"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="adminEmail">Administrator Email</Label>
          <Input
            id="adminEmail"
            type="email"
            value="mockemail@gmail.com"
          />
        </div>
        <Button onClick={handleSave} className="w-full">
          <Save className="mr-2 h-4 w-4" />
          Save General Settings
        </Button>
      </CardContent>
    </Card>
  );
};

export default GeneralSettings;