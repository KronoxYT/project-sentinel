import type { ReactNode } from 'react';
import { DashboardHeader } from '@/components/dashboard-header';
import { SidebarNav } from '@/components/sidebar-nav';
import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config';

export default async function AppLayout({ children, params: { lang } }: { children: ReactNode, params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <SidebarNav dictionary={dictionary} />
      </div>
      <div className="flex flex-col">
        <DashboardHeader dictionary={dictionary} />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
