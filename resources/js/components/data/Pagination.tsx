import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex items-center justify-between px-2 py-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Page <strong className="font-semibold text-zinc-900 dark:text-zinc-50">{currentPage}</strong> of <strong className="font-semibold text-zinc-900 dark:text-zinc-50">{totalPages}</strong>
            </p>

            <div className="flex items-center gap-1">
                <button
                    onClick={() => onChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>

                {pages.map((p) => (
                    <button
                        key={p}
                        onClick={() => onChange(p)}
                        className={cn(
                            "h-8 min-w-[32px] px-2 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors",
                            currentPage === p
                                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        )}
                    >
                        {p}
                    </button>
                ))}

                <button
                    onClick={() => onChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
