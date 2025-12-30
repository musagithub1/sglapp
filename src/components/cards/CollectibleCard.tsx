'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Lock, Gavel } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EvolutionBadge } from '@/components/ui';
import { CardEvolution } from '@/types';

interface CollectibleCardProps {
  id: string;
  name: string;
  imageURL: string;
  evolution?: CardEvolution;
  duplicates?: number;
  points?: number;
  isLocked?: boolean;
  isOwned?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
  className?: string;
}

const evolutionGradients: Record<CardEvolution, string> = {
  bronze: 'from-card-bronze/30 to-card-bronze/10',
  silver: 'from-card-silver/30 to-card-silver/10',
  gold: 'from-card-gold/30 to-card-gold/10',
  titanium: 'from-card-titanium/30 to-card-titanium/10',
  diamond: 'from-card-diamond/30 to-card-diamond/10',
  epic: 'from-card-epic/30 to-card-epic/10',
};

const evolutionBorders: Record<CardEvolution, string> = {
  bronze: 'border-card-bronze/50',
  silver: 'border-card-silver/50',
  gold: 'border-card-gold/50',
  titanium: 'border-card-titanium/50',
  diamond: 'border-card-diamond/50',
  epic: 'border-card-epic/50 animate-glow',
};

const sizeStyles = {
  sm: 'w-28',
  md: 'w-36',
  lg: 'w-44',
};

export function CollectibleCard({
  name,
  imageURL,
  evolution = 'bronze',
  duplicates = 0,
  points = 0,
  isLocked = false,
  isOwned = true,
  onClick,
  size = 'md',
  showDetails = true,
  className,
}: CollectibleCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'relative rounded-2xl overflow-hidden cursor-pointer',
        'bg-gradient-to-b',
        evolutionGradients[evolution],
        'border-2',
        evolutionBorders[evolution],
        sizeStyles[size],
        !isOwned && 'opacity-50 grayscale',
        className
      )}
    >
      {/* Card Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={imageURL || '/images/card-placeholder.png'}
          alt={name}
          fill
          className="object-cover"
        />
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-card-shine opacity-0 hover:opacity-100 transition-opacity duration-500" />
        
        {/* Locked overlay */}
        {isLocked && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="text-center">
              <Gavel className="w-8 h-8 text-yellow-500 mx-auto mb-1" />
              <span className="text-xs text-white font-medium">In Auction</span>
            </div>
          </div>
        )}

        {/* Not owned overlay */}
        {!isOwned && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Lock className="w-8 h-8 text-dark-400" />
          </div>
        )}

        {/* Duplicates badge */}
        {duplicates > 0 && isOwned && (
          <div className="absolute top-2 right-2 bg-dark-900/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
            <span className="text-xs font-bold text-white">x{duplicates + 1}</span>
          </div>
        )}
      </div>

      {/* Card Details */}
      {showDetails && (
        <div className="p-2 bg-dark-800/80 backdrop-blur-sm">
          <p className="text-sm font-medium text-white truncate mb-1">{name}</p>
          <div className="flex items-center justify-between">
            <EvolutionBadge evolution={evolution} size="sm" />
            {points > 0 && (
              <span className="text-xs font-semibold text-primary-400">
                {points} pts
              </span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

// Card grid component for displaying multiple cards
interface CardGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function CardGrid({ children, columns = 3, className }: CardGridProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };

  return (
    <div
      className={cn(
        'grid gap-3',
        gridCols[columns],
        className
      )}
    >
      {children}
    </div>
  );
}
