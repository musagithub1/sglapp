'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Sparkles,
  Gavel,
  Users,
  Gift,
  TrendingUp,
  Check,
  Trash2,
  MoreHorizontal,
} from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import { Card, CardContent, Button, Badge } from '@/components/ui';
import { cn, formatDistanceToNow } from '@/lib/utils';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    type: 'card_obtained' as const,
    title: 'New Card Obtained!',
    message: 'You obtained Dragon Warrior from the Starter Pack',
    isRead: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
  },
  {
    id: '2',
    type: 'auction_outbid' as const,
    title: 'You\'ve been outbid!',
    message: 'Someone placed a higher bid on Shadow Knight',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '3',
    type: 'friend_request' as const,
    title: 'New Friend Request',
    message: '@card_collector wants to be your friend',
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '4',
    type: 'auction_won' as const,
    title: 'Auction Won!',
    message: 'Congratulations! You won the auction for Fire Mage',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: '5',
    type: 'evolution' as const,
    title: 'Card Evolved!',
    message: 'Your Ice Queen evolved to Silver!',
    isRead: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: '6',
    type: 'referral' as const,
    title: 'Referral Bonus!',
    message: '@new_user signed up with your code. You earned 100 points!',
    isRead: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

const notificationIcons = {
  card_obtained: Sparkles,
  auction_outbid: Gavel,
  auction_won: Gavel,
  friend_request: Users,
  evolution: TrendingUp,
  referral: Gift,
};

const notificationColors = {
  card_obtained: 'bg-green-500/20 text-green-500',
  auction_outbid: 'bg-yellow-500/20 text-yellow-500',
  auction_won: 'bg-primary-500/20 text-primary-500',
  friend_request: 'bg-blue-500/20 text-blue-500',
  evolution: 'bg-purple-500/20 text-purple-500',
  referral: 'bg-pink-500/20 text-pink-500',
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <Layout
      headerProps={{
        title: 'Notifications',
        showBack: true,
        rightContent: unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            Mark all read
          </Button>
        ),
      }}
    >
      <Page>
        {notifications.length > 0 ? (
          <>
            {/* Unread Notifications */}
            {unreadCount > 0 && (
              <Section title={`Unread (${unreadCount})`}>
                <div className="space-y-2">
                  {notifications
                    .filter((n) => !n.isRead)
                    .map((notification, index) => {
                      const Icon = notificationIcons[notification.type];
                      return (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Card
                            variant="glass"
                            className="border-l-4 border-l-primary-500"
                          >
                            <CardContent className="flex items-start gap-3">
                              <div
                                className={cn(
                                  'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                                  notificationColors[notification.type]
                                )}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-white">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-dark-400 line-clamp-2">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-dark-500 mt-1">
                                  {formatDistanceToNow(notification.createdAt)}
                                </p>
                              </div>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => markAsRead(notification.id)}
                                  className="p-2 text-dark-400 hover:text-green-500 rounded-lg hover:bg-dark-700"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => deleteNotification(notification.id)}
                                  className="p-2 text-dark-400 hover:text-red-500 rounded-lg hover:bg-dark-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                </div>
              </Section>
            )}

            {/* Read Notifications */}
            {notifications.filter((n) => n.isRead).length > 0 && (
              <Section
                title="Earlier"
                action={
                  <Button variant="ghost" size="sm" onClick={clearAll}>
                    Clear all
                  </Button>
                }
              >
                <div className="space-y-2">
                  {notifications
                    .filter((n) => n.isRead)
                    .map((notification, index) => {
                      const Icon = notificationIcons[notification.type];
                      return (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Card variant="glass" className="opacity-70">
                            <CardContent className="flex items-start gap-3">
                              <div
                                className={cn(
                                  'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                                  notificationColors[notification.type]
                                )}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-dark-200">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-dark-400 line-clamp-2">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-dark-500 mt-1">
                                  {formatDistanceToNow(notification.createdAt)}
                                </p>
                              </div>
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="p-2 text-dark-400 hover:text-red-500 rounded-lg hover:bg-dark-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                </div>
              </Section>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <Bell className="w-16 h-16 text-dark-600 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">All caught up!</h2>
            <p className="text-dark-400 text-center">
              You don&apos;t have any notifications right now.
            </p>
          </div>
        )}
      </Page>
    </Layout>
  );
}
