import React, { ReactNode } from 'react';
import { Toaster } from 'sonner';

export default function AuthLayout({ children, title }: { children: ReactNode; title?: string }) {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <Toaster position="top-right" richColors />
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="h-12 w-12 rounded-2xl bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 flex items-center justify-center font-black text-xl shadow-md">
                        KA
                    </div>
                </div>
                <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    Kendali Admin
                </h2>
                {title && (
                    <p className="mt-2 text-center text-sm text-zinc-600 dark:text-zinc-400">
                        {title}
                    </p>
                )}
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
                <div className="bg-white dark:bg-zinc-900 py-8 px-6 shadow-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:px-10">
                    {children}
                </div>
            </div>
        </div>
    );
}
