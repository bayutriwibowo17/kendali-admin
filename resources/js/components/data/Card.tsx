import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    title?: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    footer?: ReactNode;
    variant?: 'default' | 'bordered' | 'hover';
    children: ReactNode;
    className?: string;
}

export function Card({ title, description, actions, footer, variant = 'default', children, className }: CardProps) {
    return (
        <div className={cn(
            "rounded-2xl bg-white dark:bg-zinc-900 overflow-hidden transition-all duration-200",
            variant === 'default' && "border border-zinc-200 dark:border-zinc-800 shadow-sm",
            variant === 'bordered' && "border-2 border-zinc-200 dark:border-zinc-800",
            variant === 'hover' && "border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700",
            className
        )}>
            {(title || description || actions) && (
                <div className="flex items-start justify-between gap-4 p-6 border-b border-zinc-100 dark:border-zinc-800/60">
                    <div className="space-y-1">
                        {title && <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-50">{title}</h3>}
                        {description && <p className="text-xs text-zinc-500 dark:text-zinc-400">{description}</p>}
                    </div>
                    {actions && <div className="flex items-center gap-2">{actions}</div>}
                </div>
            )}
            <div className="p-6">{children}</div>
            {footer && (
                <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-800/40 border-t border-zinc-100 dark:border-zinc-800">
                    {footer}
                </div>
            )}
        </div>
    );
}
