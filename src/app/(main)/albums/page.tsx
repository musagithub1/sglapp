'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen, Lock, CheckCircle } from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Badge,
  Progress,
  SkeletonCard,
} from '@/components/ui';
import { cn } from '@/lib/utils';

// Mock album data
const mockAlbums = [
  {
    id: '1',
    title: 'Dragon Warriors',
    description: 'Legendary dragons from ancient times',
    coverImageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80',
    totalCards: 50,
    collectedCards: 35,
    status: 'active' as const,
  },
  {
    id: '2',
    title: 'Mystic Mages',
    description: 'Powerful wizards and sorcerers',
    coverImageURL: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
    totalCards: 40,
    collectedCards: 40,
    status: 'active' as const,
  },
  {
    id: '3',
    title: 'Shadow Realm',
    description: 'Creatures from the dark dimension',
    coverImageURL: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    totalCards: 60,
    collectedCards: 20,
    status: 'active' as const,
  },
  {
    id: '4',
    title: 'Ancient Heroes',
    description: 'Heroes from mythology',
    coverImageURL: 'https://images.unsplash.com/photo-1569701813229-33284b643e3c?w=400&q=80',
    totalCards: 45,
    collectedCards: 45,
    status: 'closed' as const,
  },
  {
    id: '5',
    title: 'Elemental Forces',
    description: 'Masters of the elements',
    coverImageURL: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&q=80',
    totalCards: 30,
    collectedCards: 30,
    status: 'archived' as const,
  },
];

interface AlbumCardProps {
  album: typeof mockAlbums[0];
  index: number;
}

function AlbumCard({ album, index }: AlbumCardProps) {
  const progress = (album.collectedCards / album.totalCards) * 100;
  const isComplete = album.collectedCards === album.totalCards;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/albums/${album.id}`}>
        <Card hover variant="glass" padding="none" className="overflow-hidden">
          <div className="relative aspect-[4/3]">
            <Image
              src={album.coverImageURL}
              alt={album.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Status Badge */}
            <div className="absolute top-3 right-3">
              {album.status === 'active' && (
                <Badge variant="success" size="sm" dot pulse>
                  Active
                </Badge>
              )}
              {album.status === 'closed' && (
                <Badge variant="warning" size="sm">
                  Closed
                </Badge>
              )}
              {album.status === 'archived' && (
                <Badge variant="default" size="sm">
                  Archived
                </Badge>
              )}
            </div>

            {/* Complete Badge */}
            {isComplete && (
              <div className="absolute top-3 left-3">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
              </div>
            )}

            {/* Album Info */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg font-bold text-white mb-1">{album.title}</h3>
              <p className="text-sm text-dark-300 line-clamp-1">{album.description}</p>
            </div>
          </div>

          <CardContent className="pt-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-dark-400">Progress</span>
              <span className="text-sm font-medium text-white">
                {album.collectedCards}/{album.totalCards}
              </span>
            </div>
            <Progress
              value={progress}
              variant={isComplete ? 'success' : 'primary'}
              size="sm"
            />
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function AlbumsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredAlbums = mockAlbums.filter((album) => {
    if (activeTab === 'all') return true;
    return album.status === activeTab;
  });

  return (
    <Layout
      headerProps={{
        title: 'Albums',
        showBack: true,
        showNotifications: true,
      }}
    >
      <Page>
        {/* Tabs */}
        <Section>
          <Tabs defaultValue="all" onChange={setActiveTab}>
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">
                All
              </TabsTrigger>
              <TabsTrigger value="active" className="flex-1">
                Active
              </TabsTrigger>
              <TabsTrigger value="closed" className="flex-1">
                Closed
              </TabsTrigger>
              <TabsTrigger value="archived" className="flex-1">
                Archived
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </Section>

        {/* Albums Grid */}
        <Section>
          <div className="grid grid-cols-1 gap-4">
            {filteredAlbums.map((album, index) => (
              <AlbumCard key={album.id} album={album} index={index} />
            ))}
          </div>

          {filteredAlbums.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400">No albums found</p>
            </div>
          )}
        </Section>
      </Page>
    </Layout>
  );
}
