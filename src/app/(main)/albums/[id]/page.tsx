'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import { Layout, Page, Section } from '@/components/layout';
import { CollectibleCard, CardGrid } from '@/components/cards';
import {
  Card,
  CardContent,
  Badge,
  Progress,
  Button,
  Modal,
  ModalFooter,
} from '@/components/ui';
import { cn } from '@/lib/utils';
import { CardEvolution } from '@/types';

// Mock album detail data
const mockAlbumDetail = {
  id: '1',
  title: 'Dragon Warriors',
  description: 'Legendary dragons from ancient times. Collect all 50 cards to unlock exclusive rewards!',
  coverImageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800&q=80',
  totalCards: 50,
  collectedCards: 35,
  status: 'active' as const,
  rewards: {
    completion: '500 bonus points + Exclusive Epic Card',
    milestones: [
      { percent: 25, reward: '50 points', achieved: true },
      { percent: 50, reward: '100 points', achieved: true },
      { percent: 75, reward: '200 points', achieved: false },
      { percent: 100, reward: 'Epic Card + 500 points', achieved: false },
    ],
  },
};

// Mock cards in album
const mockAlbumCards = Array.from({ length: 50 }, (_, i) => ({
  id: `card-${i + 1}`,
  name: `Dragon ${['Warrior', 'Mage', 'Knight', 'Archer', 'Healer'][i % 5]} ${Math.floor(i / 5) + 1}`,
  imageURL: `https://images.unsplash.com/photo-${1577493340887 + i * 1000}?w=400&q=80`,
  evolution: ['bronze', 'silver', 'gold', 'titanium', 'diamond', 'epic'][Math.floor(Math.random() * 6)] as CardEvolution,
  points: 50 + Math.floor(Math.random() * 100),
  isOwned: i < 35,
  duplicates: i < 35 ? Math.floor(Math.random() * 10) : 0,
}));

export default function AlbumDetailPage() {
  const params = useParams();
  const [showInfo, setShowInfo] = useState(false);
  const [showMilestones, setShowMilestones] = useState(false);
  const [selectedCard, setSelectedCard] = useState<typeof mockAlbumCards[0] | null>(null);

  const album = mockAlbumDetail;
  const progress = (album.collectedCards / album.totalCards) * 100;
  const isComplete = album.collectedCards === album.totalCards;

  const ownedCards = mockAlbumCards.filter((c) => c.isOwned);
  const missingCards = mockAlbumCards.filter((c) => !c.isOwned);

  return (
    <Layout
      headerProps={{
        title: album.title,
        showBack: true,
        showNotifications: false,
      }}
    >
      <Page>
        {/* Album Header */}
        <Section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card variant="glass" padding="none" className="overflow-hidden">
              <div className="relative aspect-[2/1]">
                <Image
                  src={album.coverImageURL}
                  alt={album.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {album.status === 'active' && (
                    <Badge variant="success" size="sm" dot pulse>
                      Active
                    </Badge>
                  )}
                </div>

                {/* Complete Badge */}
                {isComplete && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="primary" size="sm">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Complete!
                    </Badge>
                  </div>
                )}

                {/* Album Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h1 className="text-2xl font-bold text-white mb-1">{album.title}</h1>
                  <p className="text-sm text-dark-300 line-clamp-2">{album.description}</p>
                </div>
              </div>

              <CardContent>
                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-dark-400">Collection Progress</span>
                    <span className="text-sm font-medium text-white">
                      {album.collectedCards}/{album.totalCards} cards
                    </span>
                  </div>
                  <Progress
                    value={progress}
                    variant={isComplete ? 'success' : 'primary'}
                    size="md"
                    showLabel
                  />
                </div>

                {/* Milestones */}
                <button
                  onClick={() => setShowMilestones(!showMilestones)}
                  className="w-full flex items-center justify-between py-2 text-dark-300 hover:text-white transition-colors"
                >
                  <span className="text-sm font-medium">Milestones & Rewards</span>
                  {showMilestones ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {showMilestones && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-2 pt-2"
                  >
                    {album.rewards.milestones.map((milestone) => (
                      <div
                        key={milestone.percent}
                        className={cn(
                          'flex items-center justify-between p-3 rounded-lg',
                          milestone.achieved
                            ? 'bg-green-500/10 border border-green-500/20'
                            : 'bg-dark-700'
                        )}
                      >
                        <div className="flex items-center gap-2">
                          {milestone.achieved ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-dark-500" />
                          )}
                          <span className="text-sm text-white">{milestone.percent}%</span>
                        </div>
                        <span
                          className={cn(
                            'text-sm',
                            milestone.achieved ? 'text-green-400' : 'text-dark-400'
                          )}
                        >
                          {milestone.reward}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Section>

        {/* Owned Cards */}
        <Section
          title={`Owned (${ownedCards.length})`}
          action={
            <Button variant="ghost" size="sm" onClick={() => setShowInfo(true)}>
              <Info className="w-4 h-4" />
            </Button>
          }
        >
          <CardGrid columns={3}>
            {ownedCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
              >
                <CollectibleCard
                  id={card.id}
                  name={card.name}
                  imageURL={card.imageURL}
                  evolution={card.evolution}
                  duplicates={card.duplicates}
                  points={card.points}
                  size="sm"
                  onClick={() => setSelectedCard(card)}
                />
              </motion.div>
            ))}
          </CardGrid>
        </Section>

        {/* Missing Cards */}
        {missingCards.length > 0 && (
          <Section title={`Missing (${missingCards.length})`}>
            <CardGrid columns={3}>
              {missingCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <div className="relative">
                    <CollectibleCard
                      id={card.id}
                      name={card.name}
                      imageURL={card.imageURL}
                      evolution={card.evolution}
                      points={card.points}
                      size="sm"
                      isLocked
                    />
                    <div className="absolute inset-0 bg-dark-900/60 rounded-xl flex items-center justify-center">
                      <Lock className="w-6 h-6 text-dark-400" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardGrid>
          </Section>
        )}
      </Page>

      {/* Card Detail Modal */}
      <Modal
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        title={selectedCard?.name || ''}
        size="md"
      >
        {selectedCard && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <CollectibleCard
                id={selectedCard.id}
                name={selectedCard.name}
                imageURL={selectedCard.imageURL}
                evolution={selectedCard.evolution}
                duplicates={selectedCard.duplicates}
                points={selectedCard.points}
                size="lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Card variant="glass" padding="sm">
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-primary-400">{selectedCard.points}</p>
                  <p className="text-xs text-dark-400">Points</p>
                </CardContent>
              </Card>
              <Card variant="glass" padding="sm">
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-white">{selectedCard.duplicates}</p>
                  <p className="text-xs text-dark-400">Duplicates</p>
                </CardContent>
              </Card>
            </div>

            {selectedCard.duplicates >= 10 && (
              <Button fullWidth variant="primary">
                Evolve Card (10 duplicates)
              </Button>
            )}
          </div>
        )}

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setSelectedCard(null)}>
            Close
          </Button>
          <Button variant="outline">
            List for Auction
          </Button>
        </ModalFooter>
      </Modal>

      {/* Info Modal */}
      <Modal
        isOpen={showInfo}
        onClose={() => setShowInfo(false)}
        title="Card Evolution"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-dark-300">
            Collect 10 duplicate cards to evolve them to the next level!
          </p>
          
          <div className="space-y-2">
            {['Bronze', 'Silver', 'Gold', 'Titanium', 'Diamond', 'Epic'].map((level, index) => (
              <div
                key={level}
                className="flex items-center justify-between p-3 bg-dark-700 rounded-lg"
              >
                <span className="text-white">{level}</span>
                <span className="text-dark-400">{(index + 1) * 50} points</span>
              </div>
            ))}
          </div>
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button onClick={() => setShowInfo(false)}>Got it!</Button>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}
