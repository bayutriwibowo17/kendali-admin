import React from 'react';
import { Loader2 } from 'lucide-react';

export function Spinner({ className = 'h-4 w-4' }: { className?: string }) {
    return <Loader2 className={`animate-spin ${className}`} />;
}

export function Skeleton({ className }: { className?: string }) {
    return <div className={`animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800 ${className}`} />;
}
