'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, ChevronDown, ChevronUp } from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Avatar,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Select,
} from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { formatNumber, cn } from '@/lib/utils';

// Mock rankings data
const generateMockRankings = (count: number) => {
  const names = [
    '@dragon_master', '@card_king', '@epic_hunter', '@mystic_lord', '@shadow_knight',
    '@fire_mage', '@ice_queen', '@thunder_god', '@phoenix_rider', '@storm_bringer',
    '@dark_wizard', '@light_warrior', '@crystal_sage', '@void_walker', '@star_seeker',
    '@moon_dancer', '@sun_guardian', '@earth_shaker', '@wind_runner', '@water_spirit',
  ];

  return Array.from({ length: count }, (_, i) => ({
    rank: i + 1,
    userId: `u${i + 1}`,
    username: names[i % names.length] + (i >= 20 ? `_${Math.floor(i / 20)}` : ''),
    avatar: `https://images.unsplash.com/photo-${1500000000000 + i * 10000}?w=100&q=80`,
    points: Math.floor(10000 - i * 150 + Math.random() * 50),
    totalCards: Math.floor(500 - i * 8 + Math.random() * 20),
    change: Math.floor(Math.random() * 10) - 5,
  }));
};

const mockGlobalRankings = generateMockRankings(50);
const mockFriendsRankings = generateMockRankings(15);

interface RankingItemProps {
  item: typeof mockGlobalRankings[0];
  index: number;
  isCurrentUser?: boolean;
}

function RankingItem({ item, index, isCurrentUser }: RankingItemProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-300" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return (
          <span className="w-6 h-6 flex items-center justify-center text-dark-400 font-bold">
            {rank}
          </span>
        );
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 border-yellow-500/30';
      case 2:
        return 'bg-gradient-to-r from-gray-400/20 to-gray-500/10 border-gray-400/30';
      case 3:
        return 'bg-gradient-to-r from-amber-600/20 to-amber-700/10 border-amber-600/30';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <Card
        variant={item.rank <= 3 ? 'default' : 'glass'}
        className={cn(
          'transition-all',
          item.rank <= 3 && getRankBg(item.rank),
          isCurrentUser && 'ring-2 ring-primary-500'
        )}
      >
        <CardContent className="flex items-center gap-3">
          {/* Rank */}
          <div className="w-8 flex-shrink-0">{getRankIcon(item.rank)}</div>

          {/* Avatar */}
          <Avatar
            src={item.avatar}
            fallback={item.username}
            size="md"
            showBorder={item.rank <= 3}
            borderColor={
              item.rank === 1
                ? 'border-yellow-400'
                : item.rank === 2
                ? 'border-gray-300'
                : item.rank === 3
                ? 'border-amber-600'
                : undefined
            }
          />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-white truncate">{item.username}</p>
              {isCurrentUser && (
                <Badge variant="primary" size="sm">
                  You
                </Badge>
              )}
            </div>
            <p className="text-sm text-dark-400">{formatNumber(item.totalCards)} cards</p>
          </div>

          {/* Points & Change */}
          <div className="text-right">
            <p className="font-bold text-primary-400">{formatNumber(item.points)}</p>
            <div
              className={cn(
                'flex items-center justify-end text-xs',
                item.change > 0
                  ? 'text-green-400'
                  : item.change < 0
                  ? 'text-red-400'
                  : 'text-dark-400'
              )}
            >
              {item.change > 0 ? (
                <>
                  <ChevronUp className="w-3 h-3" />
                  {item.change}
                </>
              ) : item.change < 0 ? (
                <>
                  <ChevronDown className="w-3 h-3" />
                  {Math.abs(item.change)}
                </>
              ) : (
                '-'
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Top50Page() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('all');

  // Find current user's rank
  const userRank = mockGlobalRankings.find((r) => r.userId === user?.id);
  const userPosition = userRank ? userRank.rank : 156; // Mock position if not in top 50

  return (
    <Layout
      headerProps={{
        title: 'Top 50',
        showBack: true,
        showNotifications: false,
      }}
    >
      <Page>
        {/* User's Position */}
        <Section>
          <Card variant="glass" className="bg-gradient-to-br from-primary-600 to-primary-800">
            <CardContent className="text-center">
              <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <p className="text-dark-200 text-sm">Your Position</p>
              <p className="text-4xl font-bold text-white">#{userPosition}</p>
              <p className="text-primary-200 text-sm mt-1">
                {formatNumber(user?.totalPoints || 0)} points
              </p>
            </CardContent>
          </Card>
        </Section>

        {/* Time Range Filter */}
        <Section>
          <Select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            options={[
              { value: 'all', label: 'All Time' },
              { value: 'month', label: 'This Month' },
              { value: 'week', label: 'This Week' },
              { value: 'today', label: 'Today' },
            ]}
          />
        </Section>

        {/* Rankings Tabs */}
        <Section>
          <Tabs defaultValue="global">
            <TabsList className="w-full">
              <TabsTrigger value="global" className="flex-1">
                Global
              </TabsTrigger>
              <TabsTrigger value="friends" className="flex-1">
                Friends
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global">
              <div className="space-y-2">
                {mockGlobalRankings.map((item, index) => (
                  <RankingItem
                    key={item.userId}
                    item={item}
                    index={index}
                    isCurrentUser={item.userId === user?.id}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="friends">
              {mockFriendsRankings.length > 0 ? (
                <div className="space-y-2">
                  {mockFriendsRankings.map((item, index) => (
                    <RankingItem
                      key={item.userId}
                      item={item}
                      index={index}
                      isCurrentUser={item.userId === user?.id}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Trophy className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                  <p className="text-dark-400">Add friends to see their rankings!</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Section>
      </Page>
    </Layout>
  );
}
