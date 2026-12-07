import React, { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    error?: boolean;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
    ({ className, leftIcon, rightIcon, error, disabled, ...props }, ref) => {
        return (
            <div className="relative flex items-center w-full">
                {leftIcon && (
                    <div className="absolute left-3.5 flex items-center pointer-events-none text-zinc-400">
                        {leftIcon}
                    </div>
                )}
                <input
                    ref={ref}
                    disabled={disabled}
                    className={cn(
                        "flex h-10 w-full rounded-[8px] border bg-white dark:bg-zinc-900 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-50 shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-50",
                        leftIcon && "pl-10",
                        rightIcon && "pr-10",
                        error 
                            ? "border-red-500 focus-visible:ring-red-500 dark:border-red-500" 
                            : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700",
                        className
                    )}
                    {...props}
                />
                {rightIcon && (
                    <div className="absolute right-3.5 flex items-center text-zinc-400">
                        {rightIcon}
                    </div>
                )}
            </div>
        );
    }
);

TextInput.displayName = 'TextInput';
