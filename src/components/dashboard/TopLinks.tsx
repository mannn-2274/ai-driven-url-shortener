'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { TopLink } from '@/types';

interface TopLinksProps {
  links: TopLink[];
}

export function TopLinks({ links }: TopLinksProps) {
  if (links.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top Links</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No links yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Links</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {links.map((link, index) => (
            <div key={link.shortCode} className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-2xl font-bold text-muted-foreground">
                  #{index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <Link 
                    href={`/${link.shortCode}`}
                    className="font-mono font-semibold text-primary hover:underline block truncate"
                  >
                    /{link.shortCode}
                  </Link>
                  <p className="text-xs text-muted-foreground truncate">
                    {link.originalUrl}
                  </p>
                </div>
              </div>
              <span className="text-lg font-semibold">
                {link.clickCount}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
