import React, { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({ icon = <FolderOpen className="h-8 w-8 text-zinc-400" />, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center bg-white dark:bg-zinc-900/50">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800 mb-4">
                {icon}
            </div>
            <h3 className="font-semibold text-base text-zinc-900 dark:text-zinc-50">{title}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mt-1 mb-6">{description}</p>
            {action && <div>{action}</div>}
        </div>
    );
}
