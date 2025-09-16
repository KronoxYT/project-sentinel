'use client';

import { FileText, HardDrive, Home, LifeBuoy, ShieldCheck, Terminal, FolderKanban, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge } from './ui/badge';
import type { getDictionary } from '@/lib/get-dictionary';
import { activityLogs } from '@/lib/data';


export function SidebarNav({ showHeader = true, dictionary }: { showHeader?: boolean, dictionary: Awaited<ReturnType<typeof getDictionary>> }) {
  const pathname = usePathname();
  const lang = pathname.split('/')[1];

  const t = dictionary.sidebar;

  const anomaliesCount = activityLogs.filter(log => log.isAnomaly).length;

  const navItems = [
      { href: `/${lang}/dashboard`, icon: Home, label: dictionary.common.overview },
      { href: `/${lang}/dashboard/projects`, icon: FolderKanban, label: t.projects },
      { href: `/${lang}/dashboard/logs`, icon: FileText, label: t.activityLogs, badge: anomaliesCount },
      { href: `/${lang}/dashboard/commands`, icon: Terminal, label: t.commands },
      { href: `/${lang}/dashboard/backups`, icon: HardDrive, label: t.backups },
  ];

  const bottomNavItems = [
      { href: `/${lang}/support`, icon: LifeBuoy, label: t.support },
      { href: `/${lang}/dashboard/settings`, icon: Settings, label: t.settings },
  ];

  const isActive = (href: string) => {
    // remove lang prefix
    const currentPath = pathname.substring(3);
    const itemPath = href.substring(3);
    if (itemPath === '/dashboard') {
        return currentPath === '/dashboard';
    }
    return currentPath.startsWith(itemPath);
  };

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      {showHeader && (
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
              <Link href={`/${lang}/dashboard`} className="flex items-center gap-2 font-semibold font-headline">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="">{t.title}</span>
              </Link>
          </div>
      )}
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(item => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${isActive(item.href) ? 'bg-muted text-primary' : ''}`}
                >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    {item.badge && item.badge > 0 && (
                        <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">{item.badge}</Badge>
                    )}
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
