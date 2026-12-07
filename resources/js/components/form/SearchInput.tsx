import React, { useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { TextInput } from '@/components/form/TextInput';

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
}

export function SearchInput({ value, onChange, onClear, placeholder = 'Search...' }: SearchInputProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                const el = document.getElementById('kendali-search-input');
                el?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="relative w-full">
            <TextInput
                id="kendali-search-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                leftIcon={<Search className="h-4 w-4 text-zinc-400" />}
                rightIcon={
                    value ? (
                        <button
                            type="button"
                            onClick={onClear}
                            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    ) : undefined
                }
            />
        </div>
    );
}
