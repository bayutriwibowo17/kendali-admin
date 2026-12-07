import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/actions/Button';

interface CopyButtonProps {
    value: string;
}

export function CopyButton({ value }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 mr-1.5" /> : <Copy className="h-3.5 w-3.5 mr-1.5" />}
            {copied ? 'Copied' : 'Copy'}
        </Button>
    );
}

interface DeleteButtonProps {
    onDelete: () => void;
    title?: string;
    description?: string;
}

export function DeleteButton({ onDelete, title = 'Delete Item?', description = 'Are you sure you want to delete this? This action cannot be undone.' }: DeleteButtonProps) {
    const [confirming, setConfirming] = useState(false);

    return (
        <>
            <Button variant="destructive" size="sm" onClick={() => setConfirming(true)}>
                Delete
            </Button>
            {confirming && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl">
                        <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-50">{title}</h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" size="sm" onClick={() => setConfirming(false)}>Cancel</Button>
                            <Button variant="destructive" size="sm" onClick={() => { onDelete(); setConfirming(false); }}>Confirm Delete</Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
