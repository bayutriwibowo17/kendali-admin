import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
    label?: string;
    error?: string;
    hint?: string;
    required?: boolean;
    children: ReactNode;
    className?: string;
}

export function FormField({ label, error, hint, required, children, className }: FormFieldProps) {
    return (
        <div className={cn("space-y-1.5", className)}>
            {label && (
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {label}
                    {required && <span className="text-red-500 ml-0.5">*</span>}
                </label>
            )}
            {children}
            {error && <p className="text-xs text-red-600 dark:text-red-400 font-medium">{error}</p>}
            {hint && !error && <p className="text-xs text-zinc-500 dark:text-zinc-400">{hint}</p>}
        </div>
    );
}
