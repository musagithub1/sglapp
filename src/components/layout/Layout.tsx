'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { BottomNav } from './BottomNav';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  showHeader?: boolean;
  headerProps?: React.ComponentProps<typeof Header>;
  className?: string;
  contentClassName?: string;
  fullHeight?: boolean;
}

export function Layout({
  children,
  showBottomNav = true,
  showHeader = true,
  headerProps,
  className,
  contentClassName,
  fullHeight = false,
}: LayoutProps) {
  return (
    <div
      className={cn(
        'min-h-screen bg-dark-900 text-white',
        fullHeight && 'h-screen overflow-hidden',
        className
      )}
    >
      {showHeader && <Header {...headerProps} />}
      
      <main
        className={cn(
          'max-w-lg mx-auto',
          showHeader && 'pt-14',
          showBottomNav && 'pb-20',
          fullHeight && 'h-full overflow-y-auto',
          contentClassName
        )}
      >
        {children}
      </main>

      {showBottomNav && <BottomNav />}
    </div>
  );
}

// Page wrapper with standard padding
interface PageProps {
  children: React.ReactNode;
  className?: string;
}

export function Page({ children, className }: PageProps) {
  return (
    <div className={cn('px-4 py-4', className)}>
      {children}
    </div>
  );
}

// Section component for grouping content
interface SectionProps {
  children: React.ReactNode;
  title?: string;
  action?: React.ReactNode;
  className?: string;
}

export function Section({ children, title, action, className }: SectionProps) {
  return (
    <section className={cn('mb-6', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-3">
          {title && (
            <h2 className="text-lg font-semibold text-white">{title}</h2>
          )}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
