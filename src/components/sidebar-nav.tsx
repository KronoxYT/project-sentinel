'use client';

import { Bell, FolderKanban, HardDrive, Home, LineChart, Package, Package2, Settings, ShieldCheck, ShoppingCart, Users, Terminal, FileText, Bot } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge } from './ui/badge';

const navItems = [
    { href: '/dashboard', icon: Home, label: 'Overview' },
    { href: '/dashboard/projects', icon: FolderKanban, label: 'Projects' },
    { href: '/dashboard/logs', icon: FileText, label: 'Activity Logs', badge: 2 },
    { href: '/dashboard/commands', icon: Terminal, label: 'Commands' },
    { href: '/dashboard/backups', icon: HardDrive, label: 'Backups' },
];

const bottomNavItems = [
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

interface SidebarNavProps {
    showHeader?: boolean;
}

export function SidebarNav({ showHeader = true }: SidebarNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard' && (pathname.startsWith('/dashboard/') && pathname !== '/dashboard')) {
        return false;
    }
    if (href === '/dashboard') {
        return pathname === '/dashboard' || pathname === '/dashboard/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      {showHeader && (
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold font-headline">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="">Project Sentinel</span>
            </Link>
        </div>
      )}
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(item => (
                <Link
                    key={item.href}
                    href={item.href === '/dashboard' ? '/dashboard/dashboard' : item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${isActive(item.href) ? 'bg-muted text-primary' : ''}`}
                >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    {item.badge && <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">{item.badge}</Badge>}
                </Link>
            ))}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <nav className="grid items-start text-sm font-medium">
            {bottomNavItems.map(item => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${isActive(item.href) ? 'bg-muted text-primary' : ''}`}
                >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                </Link>
            ))}
        </nav>
      </div>
    </div>
  );
}
