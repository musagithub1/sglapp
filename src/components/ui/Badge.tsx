'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  dot?: boolean;
  pulse?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-dark-700 text-dark-200',
  primary: 'bg-primary-500/20 text-primary-400 border border-primary-500/30',
  secondary: 'bg-secondary-500/20 text-secondary-400 border border-secondary-500/30',
  success: 'bg-green-500/20 text-green-400 border border-green-500/30',
  warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
  info: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-dark-400',
  primary: 'bg-primary-500',
  secondary: 'bg-secondary-500',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  danger: 'bg-red-500',
  info: 'bg-blue-500',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
  dot = false,
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          {pulse && (
            <span
              className={cn(
                'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                dotColors[variant]
              )}
            />
          )}
          <span
            className={cn(
              'relative inline-flex rounded-full h-2 w-2',
              dotColors[variant]
            )}
          />
        </span>
      )}
      {children}
    </span>
  );
}

// Evolution badge specifically for cards
interface EvolutionBadgeProps {
  evolution: 'bronze' | 'silver' | 'gold' | 'titanium' | 'diamond' | 'epic';
  size?: BadgeSize;
  className?: string;
}

const evolutionStyles = {
  bronze: 'bg-card-bronze/20 text-card-bronze border border-card-bronze/30',
  silver: 'bg-card-silver/20 text-card-silver border border-card-silver/30',
  gold: 'bg-card-gold/20 text-card-gold border border-card-gold/30',
  titanium: 'bg-card-titanium/20 text-card-titanium border border-card-titanium/30',
  diamond: 'bg-card-diamond/20 text-card-diamond border border-card-diamond/30',
  epic: 'bg-card-epic/20 text-card-epic border border-card-epic/30',
};

const evolutionLabels = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  titanium: 'Titanium',
  diamond: 'Diamond',
  epic: 'Epic',
};

export function EvolutionBadge({ evolution, size = 'md', className }: EvolutionBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold rounded-full',
        evolutionStyles[evolution],
        sizeStyles[size],
        evolution === 'epic' && 'animate-pulse-slow',
        className
      )}
    >
      {evolutionLabels[evolution]}
    </span>
  );
}
