/**
 * Navigation Component
 * 
 * Wrapper for Header and Sidebar
 */

import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function Navigation() {
  return (
    <>
      <Header />
      <Sidebar />
    </>
  );
}
