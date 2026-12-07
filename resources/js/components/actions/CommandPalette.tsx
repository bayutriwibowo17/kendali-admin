import React, { useState, useEffect } from 'react';
import { Search, LayoutDashboard, Box, Settings, ArrowRight } from 'lucide-react';
import { Link } from '@inertiajs/react';

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen(o => !o);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    if (!open) return null;

    const items = [
        { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { label: 'Components', href: '/components', icon: Box },
        { label: 'Settings', href: '/settings', icon: Settings },
    ].filter(i => i.label.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
            <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            
            <div className="relative z-50 w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
                <div className="flex items-center px-4 border-b border-zinc-100 dark:border-zinc-800">
                    <Search className="h-4 w-4 text-zinc-400 mr-3" />
                    <input
                        autoFocus
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Type a command or search..."
                        className="h-12 w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-50 outline-none placeholder:text-zinc-400"
                    />
                    <kbd className="rounded bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-500">ESC</kbd>
                </div>

                <div className="p-2 max-h-72 overflow-y-auto space-y-1">
                    {items.length === 0 ? (
                        <p className="p-4 text-center text-xs text-zinc-500">No results found.</p>
                    ) : (
                        items.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className="h-4 w-4 text-zinc-400" />
                                        <span>{item.label}</span>
                                    </div>
                                    <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                                </Link>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
