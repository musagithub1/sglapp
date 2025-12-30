'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, Grid3X3, LayoutGrid } from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import { CollectibleCard, CardGrid } from '@/components/cards';
import {
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Button,
  Modal,
  Select,
  Badge,
} from '@/components/ui';
import { CardEvolution } from '@/types';
import { cn } from '@/lib/utils';

// Mock user cards data
const mockUserCards = [
  {
    id: '1',
    cardId: 'c1',
    name: 'Dragon Warrior',
    imageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80',
    albumName: 'Dragon Warriors',
    evolution: 'gold' as CardEvolution,
    duplicates: 5,
    points: 150,
    isLocked: false,
  },
  {
    id: '2',
    cardId: 'c2',
    name: 'Fire Mage',
    imageURL: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
    albumName: 'Mystic Mages',
    evolution: 'silver' as CardEvolution,
    duplicates: 12,
    points: 75,
    isLocked: false,
  },
  {
    id: '3',
    cardId: 'c3',
    name: 'Shadow Knight',
    imageURL: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    albumName: 'Shadow Realm',
    evolution: 'diamond' as CardEvolution,
    duplicates: 2,
    points: 300,
    isLocked: true,
  },
  {
    id: '4',
    cardId: 'c4',
    name: 'Thunder God',
    imageURL: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&q=80',
    albumName: 'Elemental Forces',
    evolution: 'epic' as CardEvolution,
    duplicates: 0,
    points: 500,
    isLocked: false,
  },
  {
    id: '5',
    cardId: 'c5',
    name: 'Ice Queen',
    imageURL: 'https://images.unsplash.com/photo-1569701813229-33284b643e3c?w=400&q=80',
    albumName: 'Ancient Heroes',
    evolution: 'bronze' as CardEvolution,
    duplicates: 8,
    points: 50,
    isLocked: false,
  },
  {
    id: '6',
    cardId: 'c6',
    name: 'Phoenix Rising',
    imageURL: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
    albumName: 'Dragon Warriors',
    evolution: 'titanium' as CardEvolution,
    duplicates: 3,
    points: 250,
    isLocked: false,
  },
];

const evolutionOptions = [
  { value: 'all', label: 'All Evolutions' },
  { value: 'bronze', label: 'Bronze' },
  { value: 'silver', label: 'Silver' },
  { value: 'gold', label: 'Gold' },
  { value: 'titanium', label: 'Titanium' },
  { value: 'diamond', label: 'Diamond' },
  { value: 'epic', label: 'Epic' },
];

const sortOptions = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'points-high', label: 'Points: High to Low' },
  { value: 'points-low', label: 'Points: Low to High' },
  { value: 'duplicates', label: 'Most Duplicates' },
  { value: 'evolution', label: 'Evolution Level' },
  { value: 'name', label: 'Name A-Z' },
];

export default function CardsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [evolutionFilter, setEvolutionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [gridSize, setGridSize] = useState<2 | 3>(3);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  // Filter and sort cards
  const filteredCards = mockUserCards
    .filter((card) => {
      const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.albumName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesEvolution = evolutionFilter === 'all' || card.evolution === evolutionFilter;
      return matchesSearch && matchesEvolution;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'points-high':
          return b.points - a.points;
        case 'points-low':
          return a.points - b.points;
        case 'duplicates':
          return b.duplicates - a.duplicates;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const cardsWithDuplicates = mockUserCards.filter((c) => c.duplicates >= 10);

  return (
    <Layout
      headerProps={{
        title: 'My Cards',
        showBack: true,
        showNotifications: true,
      }}
    >
      <Page>
        {/* Search and Filter */}
        <Section>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
              />
            </div>
            <Button
              variant={showFilters ? 'primary' : 'outline'}
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 space-y-3"
            >
              <Select
                label="Evolution"
                value={evolutionFilter}
                onChange={(e) => setEvolutionFilter(e.target.value)}
                options={evolutionOptions}
              />
              <Select
                label="Sort By"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                options={sortOptions}
              />
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-400">Grid Size</span>
                <div className="flex gap-2">
                  <Button
                    variant={gridSize === 2 ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setGridSize(2)}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={gridSize === 3 ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setGridSize(3)}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </Section>

        {/* Tabs */}
        <Section>
          <Tabs defaultValue="all">
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">
                All ({mockUserCards.length})
              </TabsTrigger>
              <TabsTrigger value="evolve" className="flex-1">
                Ready to Evolve ({cardsWithDuplicates.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <CardGrid columns={gridSize}>
                {filteredCards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CollectibleCard
                      id={card.id}
                      name={card.name}
                      imageURL={card.imageURL}
                      evolution={card.evolution}
                      duplicates={card.duplicates}
                      points={card.points}
                      isLocked={card.isLocked}
                      size={gridSize === 2 ? 'lg' : 'md'}
                      onClick={() => setSelectedCard(card.id)}
                    />
                  </motion.div>
                ))}
              </CardGrid>

              {filteredCards.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-dark-400">No cards found</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="evolve">
              {cardsWithDuplicates.length > 0 ? (
                <CardGrid columns={gridSize}>
                  {cardsWithDuplicates.map((card, index) => (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="relative">
                        <CollectibleCard
                          id={card.id}
                          name={card.name}
                          imageURL={card.imageURL}
                          evolution={card.evolution}
                          duplicates={card.duplicates}
                          points={card.points}
                          isLocked={card.isLocked}
                          size={gridSize === 2 ? 'lg' : 'md'}
                          onClick={() => setSelectedCard(card.id)}
                        />
                        <Badge
                          variant="success"
                          size="sm"
                          className="absolute -top-2 -right-2"
                        >
                          Ready!
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </CardGrid>
              ) : (
                <div className="text-center py-12">
                  <p className="text-dark-400">
                    No cards ready to evolve. Collect 10 duplicates to evolve a card!
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Section>
      </Page>

      {/* Card Detail Modal would go here */}
    </Layout>
  );
}
