import React, { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
    breadcrumb?: ReactNode;
}

export default function AppLayout({ children, title, breadcrumb }: AppLayoutProps) {
    const [collapsed, setCollapsed] = React.useState(false);
    const [mobileOpen, setMobileOpen] = React.useState(false);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex">
            {/* Sidebar */}
            <Sidebar 
                collapsed={collapsed} 
                setCollapsed={setCollapsed} 
                mobileOpen={mobileOpen} 
                setMobileOpen={setMobileOpen} 
            />

            {/* Main Content Wrapper */}
            <div className={cn(
                "flex-1 flex flex-col transition-all duration-300",
                collapsed ? "lg:pl-20" : "lg:pl-[260px]"
            )}>
                <Topbar setMobileOpen={setMobileOpen} />

                <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(' ');
}
