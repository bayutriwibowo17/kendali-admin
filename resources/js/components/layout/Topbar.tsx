import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { 
    Search, 
    Sun, 
    Moon, 
    Bell, 
    Menu, 
    User, 
    Settings, 
    LogOut,
    CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopbarProps {
    setMobileOpen: (open: boolean) => void;
}

export function Topbar({ setMobileOpen }: TopbarProps) {
    const [darkMode, setDarkMode] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    useEffect(() => {
        const isDark = document.documentElement.classList.contains('dark') || 
            localStorage.getItem('theme') === 'dark';
        setDarkMode(isDark);
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        const newDark = !darkMode;
        setDarkMode(newDark);
        if (newDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-4 backdrop-blur-md lg:px-6">
            {/* Left: Mobile Toggle & Search Trigger */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setMobileOpen(true)}
                    className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                    <Menu className="h-5 w-5" />
                </button>

                <button 
                    onClick={() => alert('Cmd+K Command Palette (Dummy)')}
                    className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-xs text-zinc-500 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                    <Search className="h-4 w-4" />
                    <span>Search or jump to...</span>
                    <kbd className="ml-2 rounded bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-300">⌘K</kbd>
                </button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                {/* Dark Mode Toggle */}
                <button 
                    onClick={toggleDarkMode}
                    className="h-9 w-9 flex items-center justify-center rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    title="Toggle theme"
                >
                    {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
                </button>

                {/* Notifications Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false); }}
                        className="relative h-9 w-9 flex items-center justify-center rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-blue-600" />
                    </button>

                    {notificationsOpen && (
                        <div className="absolute right-0 mt-2 w-80 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-lg z-50">
                            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                                <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-50">Notifications</h3>
                                <span className="text-xs text-blue-600 dark:text-blue-400 font-medium cursor-pointer">Mark all read</span>
                            </div>
                            <div className="py-3 space-y-3">
                                <div className="flex gap-3 text-xs">
                                    <div className="h-7 w-7 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-zinc-50">System update completed successfully.</p>
                                        <p className="text-zinc-500 mt-0.5">2 minutes ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false); }}
                        className="flex items-center gap-2 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                        <div className="h-8 w-8 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center font-bold text-xs">
                            KA
                        </div>
                    </button>

                    {profileOpen && (
                        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 shadow-lg z-50">
                            <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 mb-1">
                                <p className="font-medium text-sm text-zinc-900 dark:text-zinc-50">Kendali Admin</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">admin@kendali.test</p>
                            </div>
                            <Link href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                <User className="h-4 w-4" /> Profile
                            </Link>
                            <Link href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                <Settings className="h-4 w-4" /> Settings
                            </Link>
                            <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />
                            <button 
                                onClick={() => alert('Logout dummy')}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                            >
                                <LogOut className="h-4 w-4" /> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
