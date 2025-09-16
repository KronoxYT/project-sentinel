'use client';
import * as React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Bell, Menu, Search, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { SidebarNav } from './sidebar-nav';
import type { getDictionary } from '@/lib/get-dictionary';

export function DashboardHeader({ dictionary }: { dictionary: Awaited<ReturnType<typeof getDictionary>> }) {
  const pathname = usePathname();
  const lang = pathname.split('/')[1];
  const avatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  const t = dictionary.header;
  const common = dictionary.common;

  const breadcrumb = React.useMemo(() => {
    const segments = pathname.split('/').filter(p => p && p !== 'dashboard' && p !== lang);
    
    if (segments.length === 0) {
      return <BreadcrumbItem><BreadcrumbPage>{common.overview}</BreadcrumbPage></BreadcrumbItem>;
    }
    
    return segments.map((segment, index) => {
        const href = `/${lang}/dashboard/${segments.slice(0, index + 1).join('/')}`;
        const name = segment.charAt(0).toUpperCase() + segment.slice(1);
        const isLast = index === segments.length - 1;

        return (
            <React.Fragment key={href}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    {isLast ? (
                        <BreadcrumbPage>{name}</BreadcrumbPage>
                    ) : (
                        <BreadcrumbLink asChild>
                            <Link href={href}>{name}</Link>
                        </BreadcrumbLink>
                    )}
                </BreadcrumbItem>
            </React.Fragment>
        )
    });
  }, [pathname, lang, common.overview]);

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">{t.toggleNav}</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0">
            <SheetHeader className="border-b p-4">
              <Link href={`/${lang}/dashboard`} className="flex items-center gap-2 font-semibold" onClick={() => setSheetOpen(false)}>
                <ShieldCheck className="h-6 w-6 text-primary" />
                <SheetTitle>{dictionary.sidebar.title}</SheetTitle>
              </Link>
              <SheetDescription className="sr-only">
                Main navigation menu.
              </SheetDescription>
            </SheetHeader>
          <div onClick={() => setSheetOpen(false)}>
            <SidebarNav showHeader={false} dictionary={dictionary} />
          </div>
        </SheetContent>
      </Sheet>

      <div className="hidden md:block">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href={`/${lang}/dashboard`}>{t.dashboard}</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {breadcrumb}
            </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t.searchPlaceholder}
              className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-background"
            />
          </div>
        </form>
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">{t.notifications}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Avatar>
                {avatar && <AvatarImage src={avatar.imageUrl} alt="User Avatar" />}
                <AvatarFallback>U</AvatarFallback>              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t.userMenu.label}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`/${lang}/profile`}>{t.userMenu.profile}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/${lang}/dashboard/settings`}>{t.userMenu.settings}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/${lang}/support`}>{t.userMenu.support}</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`/${lang}/login`}>{t.userMenu.logout}</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
