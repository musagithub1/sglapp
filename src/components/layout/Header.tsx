'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Bell, ArrowLeft, Settings, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showNotifications?: boolean;
  showSettings?: boolean;
  showMenu?: boolean;
  transparent?: boolean;
  className?: string;
  rightContent?: React.ReactNode;
}

export function Header({
  title,
  showBack = false,
  showNotifications = true,
  showSettings = false,
  showMenu = false,
  transparent = false,
  className,
  rightContent,
}: HeaderProps) {
  const router = useRouter();
  const { unreadCount, toggleSidebar } = useStore();

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 safe-area-top',
        transparent
          ? 'bg-transparent'
          : 'bg-dark-900/95 backdrop-blur-lg border-b border-dark-800',
        className
      )}
    >
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        {/* Left Section */}
        <div className="flex items-center gap-2 w-20">
          {showBack && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => router.back()}
              className="p-2 -ml-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          )}
          {showMenu && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleSidebar}
              className="p-2 -ml-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        {/* Center - Title */}
        {title && (
          <h1 className="text-lg font-semibold text-white truncate">{title}</h1>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-1 w-20 justify-end">
          {rightContent}
          {showNotifications && (
            <Link href="/notifications">
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="relative p-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-xs font-bold text-white flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </motion.div>
            </Link>
          )}
          {showSettings && (
            <Link href="/settings">
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-800 transition-colors"
              >
                <Settings className="w-5 h-5" />
              </motion.div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
