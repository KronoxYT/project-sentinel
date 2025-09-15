'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="mb-4 flex justify-center">
          <ShieldCheck className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl font-headline">Project Sentinel</CardTitle>
        <CardDescription>Enter your master key to access the MCP</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="master-key">Master Security Key</Label>
            <Input id="master-key" type="password" placeholder="••••••••••••" required />
          </div>
          <Link href="/dashboard" className="w-full">
            <Button className="w-full" >
              Authenticate
            </Button>
          </Link>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          All activities are logged and monitored.
        </p>
      </CardContent>
    </Card>
  );
}
