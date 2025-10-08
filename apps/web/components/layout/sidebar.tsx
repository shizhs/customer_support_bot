'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navigation = [
  {
    name: 'Chat',
    href: '/chat',
    icon: '💬',
  },
  {
    name: 'Dashboard', 
    href: '/dashboard',
    icon: '📊',
  },
  {
    name: 'Bookings',
    href: '/bookings',
    icon: '📋',
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: '👤',
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card">
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl">✈️</span>
          <span className="font-bold">Travel Support</span>
        </Link>
      </div>
      
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start',
                  isActive && 'bg-secondary'
                )}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      
      <div className="border-t p-4">
        <div className="text-xs text-muted-foreground">
          <p>Need help?</p>
          <p className="mt-1">Contact support</p>
        </div>
      </div>
    </div>
  );
}