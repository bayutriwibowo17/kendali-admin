import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Settings as SettingsIcon, 
    Box, 
    ChevronLeft, 
    ChevronRight, 
    LogOut, 
    User, 
    Menu 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
    mobileOpen: boolean;
    setMobileOpen: (open: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Components', href: '/components', icon: Box },
        { name: 'Settings', href: '/settings', icon: SettingsIcon },
    ];

    // For demo/milestone verification, check current path
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

    return (
        <>
            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-zinc-900/50 backdrop-blur-sm lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-all duration-300 ease-in-out",
                collapsed ? "w-20" : "w-[260px]",
                mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            )}>
                {/* Brand Header */}
                <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-200 dark:border-zinc-800">
                    <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
                        <img src="/kendali-icon-dark.webp" alt="Kendali" className="h-8 w-8 shrink-0 object-contain dark:invert" />
                        {!collapsed && (
                            <span className="font-bold text-lg text-zinc-900 dark:text-zinc-50 tracking-tight">
                                Kendali
                            </span>
                        )}
                    </Link>
                    <button 
                        onClick={() => setCollapsed(!collapsed)}
                        className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPath.startsWith(item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                    isActive 
                                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" 
                                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50",
                                    collapsed && "justify-center px-2"
                                )}
                                title={collapsed ? item.name : undefined}
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                {!collapsed && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </div>

                {/* User Card at bottom */}
                <div className="p-3 border-t border-zinc-200 dark:border-zinc-800">
                    <div className={cn(
                        "flex items-center gap-3 p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50",
                        collapsed && "justify-center"
                    )}>
                        <div className="h-9 w-9 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold text-zinc-700 dark:text-zinc-200">
                            KA
                        </div>
                        {!collapsed && (
                            <div className="overflow-hidden flex-1">
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50 truncate">Kendali Admin</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">admin@kendali.test</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}
