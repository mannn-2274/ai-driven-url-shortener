/**
 * Sidebar Component
 * 
 * Navigation sidebar for mobile
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/links', label: 'My Links' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/create', label: 'Create' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-background z-50" role="navigation" aria-label="Mobile navigation">
      <nav className="container mx-auto px-4 py-2">
        <ul className="flex justify-around" role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium transition-colors',
                  pathname === item.href
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                )}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
