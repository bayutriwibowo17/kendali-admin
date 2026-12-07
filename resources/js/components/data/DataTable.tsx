import React from 'react';
import { cn } from '@/lib/utils';

interface DataTableProps {
    columns: { header: string; accessor: string; cell?: (row: any) => React.ReactNode }[];
    data: any[];
    total: number;
    page: number;
    perPage: number;
    onPageChange: (page: number) => void;
    onSearch?: (search: string) => void;
    loading?: boolean;
}

export function DataTable({ columns, data, total, page, perPage, onPageChange, onSearch, loading }: DataTableProps) {
    const totalPages = Math.ceil(total / perPage) || 1;

    return (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                            {columns.map((col, idx) => (
                                <th key={idx} className="px-6 py-3.5">{col.header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                        {loading ? (
                            Array.from({ length: 3 }).map((_, idx) => (
                                <tr key={idx} className="animate-pulse">
                                    {columns.map((_, cIdx) => (
                                        <td key={cIdx} className="px-6 py-4">
                                            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                                    {columns.map((col, cIdx) => (
                                        <td key={cIdx} className="px-6 py-4 text-zinc-900 dark:text-zinc-50">
                                            {col.cell ? col.cell(row) : row[col.accessor]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <Pagination currentPage={page} totalPages={totalPages} onChange={onPageChange} />
            </div>
        </div>
    );
}
