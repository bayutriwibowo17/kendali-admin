import React, { useState } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DateFieldProps {
    date?: Date;
    onSelect: (date: Date | undefined) => void;
    placeholder?: string;
    error?: boolean;
}

export function DateField({ date, onSelect, placeholder = 'Select date...', error }: DateFieldProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState(date ? date.toISOString().split('T')[0] : '');

    return (
        <div className="relative w-full">
            <div className="relative flex items-center">
                <input
                    type="date"
                    value={inputValue}
                    onChange={(e) => {
                        setInputValue(e.target.value);
                        onSelect(e.target.value ? new Date(e.target.value) : undefined);
                    }}
                    className={cn(
                        "flex h-10 w-full rounded-[8px] border bg-white dark:bg-zinc-900 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-50 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100",
                        error ? "border-red-500" : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                    )}
                />
                <CalendarIcon className="absolute right-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
            </div>
        </div>
    );
}
