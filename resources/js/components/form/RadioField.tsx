import React from 'react';
import { cn } from '@/lib/utils';

export interface RadioOption {
    label: string;
    value: string;
    description?: string;
}

interface RadioFieldProps {
    label?: string;
    options: RadioOption[];
    value: string;
    onChange: (value: string) => void;
}

export function RadioField({ label, options, value, onChange }: RadioFieldProps) {
    return (
        <div className="space-y-3">
            {label && <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">{label}</label>}
            <div className="space-y-2">
                {options.map((option) => (
                    <label 
                        key={option.value}
                        className={cn(
                            "flex items-start gap-3 p-3 rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 cursor-pointer transition-all hover:border-zinc-300 dark:hover:border-zinc-700",
                            option.value === value && "border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-800/50"
                        )}
                    >
                        <input
                            type="radio"
                            name={label || 'radio-group'}
                            value={option.value}
                            checked={option.value === value}
                            onChange={() => onChange(option.value)}
                            className="mt-0.5 h-4 w-4 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-zinc-900 dark:focus:ring-zinc-100 cursor-pointer"
                        />
                        <div className="space-y-0.5">
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{option.label}</span>
                            {option.description && <p className="text-xs text-zinc-500 dark:text-zinc-400">{option.description}</p>}
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
}
