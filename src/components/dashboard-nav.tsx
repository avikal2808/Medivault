'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FileText,
  ShieldAlert,
  LayoutDashboard,
  LogOut,
  Pill,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { logout } from '@/lib/actions';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/records', icon: FileText, label: 'Medical Records' },
  {
    href: '/dashboard/emergency-card',
    icon: ShieldAlert,
    label: 'Emergency Card',
  },
  { href: '/dashboard/medicine', icon: Pill, label: 'Medicine Info' },
];

export default function DashboardNav({ isMobile = false }) {
  const pathname = usePathname();

  const navContent = (
    <>
      <div className="flex h-16 items-center px-4 border-b">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <ShieldAlert className="h-6 w-6 text-primary" />
          <span className="">MediVault</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {navItems.map((item) => {
            if (item.label === 'Emergency Card') {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-destructive font-bold transition-all hover:text-primary',
                    pathname === item.href && 'bg-muted text-destructive'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  pathname === item.href && 'bg-muted text-primary'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <form action={logout}>
          <Button variant="ghost" className="w-full justify-start">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </form>
      </div>
    </>
  );

  if (isMobile) {
    return navContent;
  }

  return (
    <div className="hidden border-r bg-background md:block w-64">
      <div className="flex h-full max-h-screen flex-col gap-2">{navContent}</div>
    </div>
  );
}
