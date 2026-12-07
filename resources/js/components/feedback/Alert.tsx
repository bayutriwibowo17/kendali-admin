import React, { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlertProps {
    variant?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    children: ReactNode;
    onDismiss?: () => void;
}

const alertConfig = {
    info: { icon: Info, bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900', text: 'text-blue-900 dark:text-blue-200', iconColor: 'text-blue-600 dark:text-blue-400' },
    success: { icon: CheckCircle2, bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900', text: 'text-emerald-900 dark:text-emerald-200', iconColor: 'text-emerald-600 dark:text-emerald-400' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900', text: 'text-amber-900 dark:text-amber-200', iconColor: 'text-amber-600 dark:text-amber-400' },
    error: { icon: AlertCircle, bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900', text: 'text-rose-900 dark:text-rose-200', iconColor: 'text-rose-600 dark:text-rose-400' },
};

export function Alert({ variant = 'info', title, children, onDismiss }: AlertProps) {
    const config = alertConfig[variant];
    const Icon = config.icon;

    return (
        <div className={cn("flex items-start gap-3 p-4 rounded-xl border", config.bg, config.text)}>
            <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", config.iconColor)} />
            <div className="flex-1 text-sm">
                {title && <h4 className="font-semibold mb-0.5">{title}</h4>}
                <div className="leading-relaxed">{children}</div>
            </div>
            {onDismiss && (
                <button onClick={onDismiss} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}
