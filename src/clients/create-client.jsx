import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Save, Shield } from 'lucide-react';
import { toast } from 'sonner';

const CreateClient = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      clientId: '',
      description: '',
      clientType: 'public',
      enabled: true,
      standardFlow: true,
      implicitFlow: false,
      directAccess: true,
      serviceAccountsEnabled: false,
      redirectUris: '',
      webOrigins: ''
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success('Client created successfully!');
      navigate('/admin/clients');
    } catch (error) {
      toast.error('Failed to create client');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Client</h1>
          <p className="text-muted-foreground">
            Configure a new OAuth client application
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>
                Configure the basic client settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Client Name *</Label>
                <Input
                  id="name"
                  {...register('name', { required: 'Client name is required' })}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientId">Client ID *</Label>
                <Input
                  id="clientId"
                  {...register('clientId', { required: 'Client ID is required' })}
                />
                {errors.clientId && (
                  <p className="text-sm text-destructive">{errors.clientId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="Brief description of this client application"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientType">Client Type</Label>
                <Select defaultValue="public" onValueChange={(value) => setValue('clientType', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="confidential">Confidential</SelectItem>
                  </SelectContent>
                </Select>
                <div className="text-sm text-muted-foreground">
                  Public clients cannot store credentials securely
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Authentication Flow</CardTitle>
              <CardDescription>
                Configure which authentication flows are enabled for this client
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Standard Flow</Label>
                  <div className="text-sm text-muted-foreground">
                    Enable authorization code flow
                  </div>
                </div>
                <Switch
                  checked={watch('standardFlow')}
                  onCheckedChange={(checked) => setValue('standardFlow', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Implicit Flow</Label>
                  <div className="text-sm text-muted-foreground">
                    Enable implicit flow (not recommended)
                  </div>
                </div>
                <Switch
                  checked={watch('implicitFlow')}
                  onCheckedChange={(checked) => setValue('implicitFlow', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Direct Access Grants</Label>
                  <div className="text-sm text-muted-foreground">
                    Enable resource owner password credentials grant
                  </div>
                </div>
                <Switch
                  checked={watch('directAccess')}
                  onCheckedChange={(checked) => setValue('directAccess', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Service Accounts Enabled</Label>
                  <div className="text-sm text-muted-foreground">
                    Enable service account for this client
                  </div>
                </div>
                <Switch
                  checked={watch('serviceAccountsEnabled')}
                  onCheckedChange={(checked) => setValue('serviceAccountsEnabled', checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Access Settings</CardTitle>
              <CardDescription>
                Configure valid redirect URIs and web origins
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="redirectUris">Valid Redirect URIs</Label>
                <Textarea
                  id="redirectUris"
                  {...register('redirectUris')}
                  placeholder="http://localhost:3000/*&#10;https://myapp.com/*"
                  rows={3}
                />
                <div className="text-sm text-muted-foreground">
                  One URI per line. Use * as wildcard.
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="webOrigins">Web Origins</Label>
                <Textarea
                  id="webOrigins"
                  {...register('webOrigins')}
                  placeholder="http://localhost:3000&#10;https://myapp.com"
                  rows={3}
                />
                <div className="text-sm text-muted-foreground">
                  One origin per line for CORS configuration.
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button type="submit" disabled={isSubmitting} className="flex-1">
              <Save className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Creating...' : 'Create Client'}
            </Button>
            <Button type="button" variant="outline" asChild className="flex-1">
              <Link to="/admin/clients">Cancel</Link>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateClient;