import React, { ReactNode } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from '@/components/data/Card';
import { cn } from '@/lib/utils';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: ReactNode;
    trend?: string;
    trendDirection?: 'up' | 'down' | 'neutral';
    description?: string;
}

export function StatCard({ title, value, icon, trend, trendDirection = 'up', description }: StatCardProps) {
    return (
        <Card className="relative overflow-hidden">
            <div className="flex items-start justify-between">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{title}</span>
                {icon && (
                    <div className="h-10 w-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                        {icon}
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl lg:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">{value}</span>
                {trend && (
                    <span className={cn(
                        "inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full",
                        trendDirection === 'up' && "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
                        trendDirection === 'down' && "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400",
                        trendDirection === 'neutral' && "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                    )}>
                        {trendDirection === 'up' && <ArrowUpRight className="h-3 w-3 mr-0.5" />}
                        {trendDirection === 'down' && <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                        {trend}
                    </span>
                )}
            </div>

            {description && (
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
            )}
        </Card>
    );
}
