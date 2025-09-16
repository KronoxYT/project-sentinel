'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    // In a real application, you'd have authentication logic here.
    // For this prototype, we'll just navigate to the dashboard.
    startTransition(() => {
      router.push('/dashboard');
    });
  };

  const isDisabled = isLoading || isPending;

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
                <Input id="master-key" type="password" placeholder="••••••••••••" required disabled={isDisabled} />
                </div>
                <Button type="submit" className="w-full" disabled={isDisabled}>
                  {isDisabled && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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
