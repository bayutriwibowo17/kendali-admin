import React from 'react';
import { cn } from '@/lib/utils';

export type StatusType = 'active' | 'pending' | 'inactive' | 'suspended' | 'verified';

interface StatusBadgeProps {
    status: StatusType | string;
    label?: string;
}

const statusMap: Record<string, { bg: string; text: string; dot: string }> = {
    active: { bg: 'bg-teal-50 dark:bg-teal-950/40', text: 'text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
    pending: { bg: 'bg-amber-50 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
    inactive: { bg: 'bg-zinc-100 dark:bg-zinc-800', text: 'text-zinc-600 dark:text-zinc-400', dot: 'bg-zinc-400' },
    suspended: { bg: 'bg-rose-50 dark:bg-rose-950/40', text: 'text-rose-700 dark:text-rose-300', dot: 'bg-rose-500' },
    verified: { bg: 'bg-blue-50 dark:bg-blue-950/40', text: 'text-blue-700 dark:text-blue-300', dot: 'bg-blue-500' },
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
    const config = statusMap[status.toLowerCase()] || statusMap.inactive;
    const displayText = label || status;

    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize",
            config.bg,
            config.text
        )}>
            <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
            {displayText}
        </span>
    );
}
