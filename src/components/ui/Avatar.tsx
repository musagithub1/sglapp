'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  fallback?: string;
  showBorder?: boolean;
  borderColor?: string;
}

const sizeStyles = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
};

const iconSizes = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-7 h-7',
  xl: 'w-10 h-10',
};

const textSizes = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
  xl: 'text-2xl',
};

export function Avatar({
  src,
  alt = 'Avatar',
  size = 'md',
  className,
  fallback,
  showBorder = false,
  borderColor = 'border-primary-500',
}: AvatarProps) {
  const [error, setError] = React.useState(false);

  const initials = fallback
    ? fallback
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : null;

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden bg-dark-700 flex items-center justify-center',
        sizeStyles[size],
        showBorder && `ring-2 ${borderColor}`,
        className
      )}
    >
      {src && !error ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          onError={() => setError(true)}
        />
      ) : initials ? (
        <span className={cn('font-semibold text-dark-300', textSizes[size])}>
          {initials}
        </span>
      ) : (
        <User className={cn('text-dark-400', iconSizes[size])} />
      )}
    </div>
  );
}

interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function AvatarGroup({
  children,
  max = 4,
  size = 'md',
  className,
}: AvatarGroupProps) {
  const childArray = React.Children.toArray(children);
  const visibleChildren = childArray.slice(0, max);
  const remainingCount = childArray.length - max;

  return (
    <div className={cn('flex -space-x-2', className)}>
      {visibleChildren.map((child, index) => (
        <div
          key={index}
          className="relative ring-2 ring-dark-900 rounded-full"
          style={{ zIndex: visibleChildren.length - index }}
        >
          {child}
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            'relative rounded-full bg-dark-700 flex items-center justify-center ring-2 ring-dark-900',
            sizeStyles[size]
          )}
          style={{ zIndex: 0 }}
        >
          <span className={cn('font-semibold text-dark-300', textSizes[size])}>
            +{remainingCount}
          </span>
        </div>
      )}
    </div>
  );
}
