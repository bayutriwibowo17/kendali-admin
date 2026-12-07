import React, { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    side?: 'left' | 'right';
}

export function Drawer({ open, onOpenChange, title, children, side = 'right' }: DrawerProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && open) {
                onOpenChange(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onOpenChange]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => onOpenChange(false)} />

            <div className={cn(
                "relative z-50 w-full max-w-md bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col transition-transform duration-300 animate-in",
                side === 'right' ? "ml-auto slide-in-from-right" : "mr-auto slide-in-from-left"
            )}>
                <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50">{title}</h3>
                    <button
                        onClick={() => onOpenChange(false)}
                        className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">{children}</div>
            </div>
        </div>
    );
}
