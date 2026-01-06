/**
 * Header Component
 * 
 * Main application header with navigation
 */

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="border-b" role="banner">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary" aria-label="Home - URL Shortener">
          URL Shortener
        </Link>
        
        <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
          <Link href="/" className="text-sm font-medium hover:text-primary">
            Dashboard
          </Link>
          <Link href="/links" className="text-sm font-medium hover:text-primary">
            My Links
          </Link>
          <Link href="/analytics" className="text-sm font-medium hover:text-primary">
            Analytics
          </Link>
        </nav>
        
        <Link href="/create">
          <Button aria-label="Create new short URL">Create Short URL</Button>
        </Link>
      </div>
    </header>
  );
}
