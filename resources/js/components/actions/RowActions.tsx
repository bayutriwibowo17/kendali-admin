import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Edit, Eye, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RowActionsProps {
    onEdit?: () => void;
    onView?: () => void;
    onDelete?: () => void;
    extraActions?: { label: string; icon?: React.ReactNode; onClick: () => void }[];
}

export function RowActions({ onEdit, onView, onDelete, extraActions }: RowActionsProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={menuRef} className="relative inline-block text-left">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
                <MoreHorizontal className="h-4 w-4" />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-1 w-44 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1 shadow-lg z-50 animate-in fade-in zoom-in-95 duration-150">
                    {onView && (
                        <button
                            onClick={() => { onView(); setIsOpen(false); }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            <Eye className="h-3.5 w-3.5" /> View details
                        </button>
                    )}
                    {onEdit && (
                        <button
                            onClick={() => { onEdit(); setIsOpen(false); }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            <Edit className="h-3.5 w-3.5" /> Edit item
                        </button>
                    )}
                    {extraActions?.map((act, idx) => (
                        <button
                            key={idx}
                            onClick={() => { act.onClick(); setIsOpen(false); }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            {act.icon} {act.label}
                        </button>
                    ))}
                    {onDelete && (
                        <>
                            <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />
                            <button
                                onClick={() => { onDelete(); setIsOpen(false); }}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                            >
                                <Trash2 className="h-3.5 w-3.5" /> Delete
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
