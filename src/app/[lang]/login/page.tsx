'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, ShieldCheck } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useTransition } from 'react';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';

// This is a mock dictionary for the component.
// In a real app, you would pass the dictionary as a prop from the parent component.
const dictionary = {
    "login": {
        "title": "Project Sentinel",
        "description": "Enter your master key to access the MCP",
        "formLabel": "Master Security Key",
        "formPlaceholder": "••••••••••••",
        "buttonText": "Authenticate",
        "footerText": "All activities are logged and monitored."
    }
}

export default function LoginPage({ params: { lang } }: { params: { lang: Locale } }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);
  const [dict, setDict] = useState(dictionary);

  useState(async () => {
    const dictionary = await getDictionary(lang);
    setDict(dictionary);
  });

  const handleLogin = () => {
    setIsLoading(true);
    // In a real application, you'd have authentication logic here.
    // For this prototype, we'll just navigate to the dashboard.
    startTransition(() => {
      const newPath = pathname.replace('/login', '/dashboard');
      router.push(newPath);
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
            <CardTitle>{dict.login.title}</CardTitle>
            <CardDescription>{dict.login.description}</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="master-key">{dict.login.formLabel}</Label>
                <Input id="master-key" type="password" placeholder={dict.login.formPlaceholder} required disabled={isDisabled} />
                </div>
                <Button type="submit" className="w-full" disabled={isDisabled}>
                  {isDisabled && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {dict.login.buttonText}
                </Button>
            </div>
            </form>
            <p className="mt-4 text-center text-xs text-muted-foreground">
            {dict.login.footerText}
            </p>
        </CardContent>
        </Card>
    </div>
  );
}
