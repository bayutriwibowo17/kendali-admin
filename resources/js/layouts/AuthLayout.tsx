import React, { ReactNode } from 'react';
import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
            {/* Left Brand Panel (Desktop only) */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 text-white p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/50 via-zinc-900 to-zinc-950 pointer-events-none" />
                
                <div className="relative z-10 flex items-center gap-3">
                    <img src="/kendali-logo-k.webp" alt="Kendali" className="h-10 w-10 object-contain invert" />
                    <span className="font-bold text-xl tracking-tight">Kendali Admin</span>
                </div>

                <div className="relative z-10 max-w-md space-y-4">
                    <h1 className="text-3xl font-bold tracking-tight">Secure & Robust Admin Engine</h1>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                        Kendali provides a bulletproof management foundation with strict adherence to architectural standards, rapid state management, and enterprise-grade security.
                    </p>
                </div>

                <div className="relative z-10 text-xs text-zinc-500">
                    &copy; {new Date().getFullYear()} Kendali Admin System. All rights reserved.
                </div>
            </div>

            {/* Right Form Content */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12">
                <div className="w-full max-w-md space-y-6">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-2">
                        <img src="/kendali-icon-dark.webp" alt="Kendali" className="h-10 w-10 object-contain dark:invert lg:hidden mb-2" />
                        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h2>
                        {subtitle && <p className="text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
                    </div>

                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
