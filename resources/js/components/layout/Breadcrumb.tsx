import React, { ReactNode } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '@inertiajs/react';

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center space-x-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
            <Link href="/dashboard" className="flex items-center hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                <Home className="h-3.5 w-3.5" />
            </Link>
            {items.map((item, index) => (
                <React.Fragment key={index}>
                    <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                    {item.href ? (
                        <Link href={item.href} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                            {item.label}
                        </Link>
                    ) : (
                        <span className="font-medium text-zinc-900 dark:text-zinc-50">{item.label}</span>
                    )}
                </React.Fragment>
            ))}
        </nav>
    );
}
