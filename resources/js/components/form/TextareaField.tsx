import React, { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: boolean;
}

export const TextareaField = React.forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
    ({ className, error, disabled, ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                disabled={disabled}
                className={cn(
                    "flex w-full rounded-[8px] border bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-50 shadow-sm transition-colors placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 resize-y",
                    error 
                        ? "border-red-500 focus-visible:ring-red-500" 
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700",
                    className
                )}
                {...props}
            />
        );
    }
);

TextareaField.displayName = 'TextareaField';
