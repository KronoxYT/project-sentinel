'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    // In a real application, you'd have authentication logic here.
    // For this prototype, we'll just navigate to the dashboard.
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
            <div className="mb-4 flex justify-center">
            <ShieldCheck className="h-12 w-12 text-primary" />
            </div>
            <CardTitle>Project Sentinel</CardTitle>
            <CardDescription>Enter your master key to access the MCP</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="master-key">Master Security Key</Label>
                <Input id="master-key" type="password" placeholder="••••••••••••" required />
                </div>
                <Button type="submit" className="w-full">
                Authenticate
                </Button>
            </div>
            </form>
            <p className="mt-4 text-center text-xs text-muted-foreground">
            All activities are logged and monitored.
            </p>
        </CardContent>
        </Card>
    </div>
  );
}
