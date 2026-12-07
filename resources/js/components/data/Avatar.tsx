import React from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps {
    src?: string;
    alt?: string;
    name?: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function Avatar({ src, alt = 'Avatar', name, size = 'md', className }: AvatarProps) {
    const getInitials = (str?: string) => {
        if (!str) return 'KA';
        return str
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className={cn(
            "relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold select-none",
            size === 'sm' && "h-8 w-8 text-xs",
            size === 'md' && "h-10 w-10 text-sm",
            size === 'lg' && "h-12 w-12 text-base",
            className
        )}>
            {src ? (
                <img src={src} alt={alt} className="h-full w-full object-cover" />
            ) : (
                <span>{getInitials(name)}</span>
            )}
        </div>
    );
}
