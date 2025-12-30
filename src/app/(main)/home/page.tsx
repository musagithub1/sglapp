'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  QrCode,
  BookOpen,
  ShoppingBag,
  Gavel,
  Users,
  Trophy,
  Bell,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import { Card, CardContent, Avatar, Badge, Progress } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { useStore } from '@/store/useStore';
import { formatNumber, formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

const quickAccessItems = [
  { href: '/scan', icon: QrCode, label: 'Scan', color: 'bg-primary-500' },
  { href: '/albums', icon: BookOpen, label: 'Albums', color: 'bg-blue-500' },
  { href: '/store', icon: ShoppingBag, label: 'Store', color: 'bg-green-500' },
  { href: '/marketplace', icon: Gavel, label: 'Market', color: 'bg-yellow-500' },
  { href: '/social', icon: Users, label: 'Social', color: 'bg-pink-500' },
  { href: '/top50', icon: Trophy, label: 'Top 50', color: 'bg-purple-500' },
];

// Mock banner data
const banners = [
  {
    id: '1',
    imageURL: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80',
    title: 'New Album Launch',
    linkURL: '/albums',
  },
  {
    id: '2',
    imageURL: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',
    title: 'Special Event',
    linkURL: '/store',
  },
];

export default function HomePage() {
  const { user } = useAuth();
  const { unreadCount } = useStore();
  const [currentBanner, setCurrentBanner] = React.useState(0);

  // Auto-rotate banners
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (!user) return null;

  return (
    <Layout
      headerProps={{
        showNotifications: true,
        showSettings: true,
        rightContent: unreadCount > 0 && (
          <Badge variant="danger" size="sm" dot pulse>
            {unreadCount}
          </Badge>
        ),
      }}
    >
      <Page>
        {/* Profile Header */}
        <Section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <Link href="/profile">
              <Avatar
                src={user.photoURL}
                fallback={user.username}
                size="xl"
                showBorder
                borderColor="border-primary-500"
              />
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-white">{user.username}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Sparkles className="w-4 h-4 text-primary-400" />
                <span className="text-primary-400 font-semibold">
                  {formatNumber(user.totalPoints)} pts
                </span>
              </div>
            </div>
            <Link href="/notifications">
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="relative p-3 bg-dark-800 rounded-xl"
              >
                <Bell className="w-5 h-5 text-dark-300" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs font-bold text-white flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </motion.div>
            </Link>
          </motion.div>
        </Section>

        {/* Stats Cards */}
        <Section>
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card variant="glass" padding="sm">
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-white">
                    {formatNumber(user.totalCards)}
                  </p>
                  <p className="text-xs text-dark-400">Cards</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card variant="glass" padding="sm">
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-primary-400">
                    {formatNumber(user.totalPoints)}
                  </p>
                  <p className="text-xs text-dark-400">Points</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="glass" padding="sm">
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-green-400">
                    {formatCurrency(user.balance)}
                  </p>
                  <p className="text-xs text-dark-400">Balance</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Section>

        {/* Banner Carousel */}
        <Section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="relative aspect-[2/1] rounded-2xl overflow-hidden"
          >
            {banners.map((banner, index) => (
              <Link key={banner.id} href={banner.linkURL}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentBanner ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className={cn(
                    'absolute inset-0 bg-cover bg-center',
                    index !== currentBanner && 'pointer-events-none'
                  )}
                  style={{ backgroundImage: `url(${banner.imageURL})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-lg font-bold text-white">{banner.title}</h3>
                  </div>
                </motion.div>
              </Link>
            ))}
            {/* Dots */}
            <div className="absolute bottom-2 right-4 flex gap-1">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentBanner(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-colors',
                    index === currentBanner ? 'bg-white' : 'bg-white/40'
                  )}
                />
              ))}
            </div>
          </motion.div>
        </Section>

        {/* Quick Access Grid */}
        <Section title="Quick Access">
          <div className="grid grid-cols-3 gap-3">
            {quickAccessItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Link href={item.href}>
                  <Card hover variant="glass" padding="sm">
                    <CardContent className="text-center py-2">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2',
                          item.color
                        )}
                      >
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-sm font-medium text-dark-200">
                        {item.label}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Recent Activity */}
        <Section
          title="Recent Activity"
          action={
            <Link
              href="/notifications"
              className="text-sm text-primary-400 flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          }
        >
          <Card variant="glass">
            <CardContent className="divide-y divide-dark-700">
              {/* Mock activity items */}
              <div className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-green-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Card obtained</p>
                  <p className="text-xs text-dark-400">Dragon Warrior - Gold</p>
                </div>
                <span className="text-xs text-dark-500">2h ago</span>
              </div>
              <div className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Card evolved</p>
                  <p className="text-xs text-dark-400">Fire Mage → Silver</p>
                </div>
                <span className="text-xs text-dark-500">5h ago</span>
              </div>
              <div className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <Gavel className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Auction won</p>
                  <p className="text-xs text-dark-400">Shadow Knight - $25.00</p>
                </div>
                <span className="text-xs text-dark-500">1d ago</span>
              </div>
            </CardContent>
          </Card>
        </Section>
      </Page>
    </Layout>
  );
}
