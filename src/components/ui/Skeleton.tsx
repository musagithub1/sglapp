'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'shimmer' | 'none';
}

export function Skeleton({
  className,
  variant = 'default',
  width,
  height,
  animation = 'pulse',
}: SkeletonProps) {
  const variantStyles = {
    default: 'rounded-lg',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
  };

  const animationStyles = {
    pulse: 'animate-pulse',
    shimmer: 'animate-shimmer bg-gradient-to-r from-dark-700 via-dark-600 to-dark-700 bg-[length:200%_100%]',
    none: '',
  };

  return (
    <div
      className={cn(
        'bg-dark-700',
        variantStyles[variant],
        animationStyles[animation],
        className
      )}
      style={{
        width: width,
        height: height,
      }}
    />
  );
}

// Pre-built skeleton components for common use cases
export function SkeletonCard() {
  return (
    <div className="bg-dark-800 rounded-2xl p-4 border border-dark-700">
      <Skeleton className="w-full h-40 mb-4" />
      <Skeleton className="w-3/4 h-4 mb-2" />
      <Skeleton className="w-1/2 h-4" />
    </div>
  );
}

export function SkeletonAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  return <Skeleton variant="circular" className={sizes[size]} />;
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-4', i === lines - 1 ? 'w-2/3' : 'w-full')}
        />
      ))}
    </div>
  );
}

export function SkeletonListItem() {
  return (
    <div className="flex items-center gap-3 p-3">
      <SkeletonAvatar />
      <div className="flex-1">
        <Skeleton className="w-1/3 h-4 mb-2" />
        <Skeleton className="w-2/3 h-3" />
      </div>
    </div>
  );
}

export function SkeletonCollectibleCard() {
  return (
    <div className="bg-dark-800 rounded-2xl overflow-hidden border border-dark-700">
      <Skeleton className="w-full aspect-[3/4]" />
      <div className="p-3">
        <Skeleton className="w-2/3 h-4 mb-2" />
        <div className="flex items-center justify-between">
          <Skeleton className="w-16 h-5 rounded-full" />
          <Skeleton className="w-12 h-4" />
        </div>
      </div>
    </div>
  );
}
