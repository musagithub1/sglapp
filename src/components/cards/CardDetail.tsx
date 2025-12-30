'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Sparkles, TrendingUp, Calendar, Tag, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, EvolutionBadge, Progress, Card, CardContent } from '@/components/ui';
import {
  CardEvolution,
  EVOLUTION_ORDER,
  DUPLICATES_FOR_EVOLUTION,
  EVOLUTION_POINTS_MULTIPLIER,
} from '@/types';

interface CardDetailProps {
  name: string;
  description: string;
  imageURL: string;
  albumName: string;
  evolution: CardEvolution;
  duplicates: number;
  basePoints: number;
  totalPoints: number;
  obtainedAt: Date;
  obtainedVia: 'scan' | 'purchase' | 'auction' | 'trade';
  evolutionHistory: { evolution: CardEvolution; date: Date }[];
  isLocked: boolean;
  onEvolve?: () => void;
  onSell?: () => void;
  className?: string;
}

const evolutionGradients: Record<CardEvolution, string> = {
  bronze: 'from-card-bronze via-card-bronze/50 to-transparent',
  silver: 'from-card-silver via-card-silver/50 to-transparent',
  gold: 'from-card-gold via-card-gold/50 to-transparent',
  titanium: 'from-card-titanium via-card-titanium/50 to-transparent',
  diamond: 'from-card-diamond via-card-diamond/50 to-transparent',
  epic: 'from-card-epic via-card-epic/50 to-transparent',
};

const obtainedViaLabels = {
  scan: 'Code Scan',
  purchase: 'Store Purchase',
  auction: 'Auction',
  trade: 'Trade',
};

export function CardDetail({
  name,
  description,
  imageURL,
  albumName,
  evolution,
  duplicates,
  basePoints,
  totalPoints,
  obtainedAt,
  obtainedVia,
  evolutionHistory,
  isLocked,
  onEvolve,
  onSell,
  className,
}: CardDetailProps) {
  const currentEvolutionIndex = EVOLUTION_ORDER.indexOf(evolution);
  const canEvolve = duplicates >= DUPLICATES_FOR_EVOLUTION && currentEvolutionIndex < EVOLUTION_ORDER.length - 1;
  const nextEvolution = EVOLUTION_ORDER[currentEvolutionIndex + 1];
  const evolutionProgress = Math.min((duplicates / DUPLICATES_FOR_EVOLUTION) * 100, 100);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Card Image with gradient background */}
      <div className="relative">
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-b opacity-30 rounded-3xl',
            evolutionGradients[evolution]
          )}
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative aspect-[3/4] max-w-xs mx-auto rounded-3xl overflow-hidden shadow-2xl"
        >
          <Image
            src={imageURL || '/images/card-placeholder.png'}
            alt={name}
            fill
            className="object-cover"
          />
          {/* Shine animation for epic cards */}
          {evolution === 'epic' && (
            <div className="absolute inset-0 bg-card-shine animate-shimmer" />
          )}
        </motion.div>
      </div>

      {/* Card Info */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-white">{name}</h1>
        <p className="text-dark-400">{albumName}</p>
        <div className="flex items-center justify-center gap-2">
          <EvolutionBadge evolution={evolution} size="lg" />
          {duplicates > 0 && (
            <span className="px-3 py-1 bg-dark-700 rounded-full text-sm font-medium text-dark-200">
              x{duplicates + 1}
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <Card variant="glass" className="mx-4">
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-primary-400 mb-1">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Total Points</span>
              </div>
              <p className="text-2xl font-bold text-white">{totalPoints}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-secondary-400 mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">Multiplier</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {EVOLUTION_POINTS_MULTIPLIER[evolution]}x
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evolution Progress */}
      {currentEvolutionIndex < EVOLUTION_ORDER.length - 1 && (
        <Card variant="glass" className="mx-4">
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-dark-300">Evolution Progress</span>
              <span className="text-sm text-dark-400">
                {duplicates}/{DUPLICATES_FOR_EVOLUTION} duplicates
              </span>
            </div>
            <Progress value={evolutionProgress} variant="secondary" size="md" />
            {nextEvolution && (
              <p className="text-xs text-dark-400 mt-2 text-center">
                {canEvolve
                  ? `Ready to evolve to ${nextEvolution}!`
                  : `Collect ${DUPLICATES_FOR_EVOLUTION - duplicates} more duplicates to evolve to ${nextEvolution}`}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Details */}
      <Card variant="glass" className="mx-4">
        <CardContent className="space-y-3">
          <p className="text-dark-300 text-sm">{description}</p>
          
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-dark-400" />
            <span className="text-dark-400">Obtained:</span>
            <span className="text-dark-200">{format(obtainedAt, 'MMM d, yyyy')}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Tag className="w-4 h-4 text-dark-400" />
            <span className="text-dark-400">Via:</span>
            <span className="text-dark-200">{obtainedViaLabels[obtainedVia]}</span>
          </div>
        </CardContent>
      </Card>

      {/* Evolution History */}
      {evolutionHistory.length > 0 && (
        <Card variant="glass" className="mx-4">
          <CardContent>
            <div className="flex items-center gap-2 mb-3">
              <History className="w-4 h-4 text-dark-400" />
              <span className="text-sm font-medium text-dark-300">Evolution History</span>
            </div>
            <div className="space-y-2">
              {evolutionHistory.map((entry, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <EvolutionBadge evolution={entry.evolution} size="sm" />
                  <span className="text-dark-400">
                    {format(entry.date, 'MMM d, yyyy')}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="px-4 space-y-2">
        {canEvolve && !isLocked && (
          <Button
            fullWidth
            variant="secondary"
            onClick={onEvolve}
            leftIcon={<Sparkles className="w-5 h-5" />}
          >
            Evolve to {nextEvolution}
          </Button>
        )}
        {!isLocked && (
          <Button
            fullWidth
            variant="outline"
            onClick={onSell}
          >
            Sell in Marketplace
          </Button>
        )}
        {isLocked && (
          <p className="text-center text-sm text-yellow-500">
            This card is currently in an active auction
          </p>
        )}
      </div>
    </div>
  );
}
