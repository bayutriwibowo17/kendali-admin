import React from 'react';
import { Modal } from '@/components/feedback/Modal';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    loading?: boolean;
    variant?: 'danger' | 'default';
}

export function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    onConfirm,
    loading = false,
    variant = 'default'
}: ConfirmDialogProps) {
    return (
        <Modal open={open} onOpenChange={onOpenChange} title={title} size="sm">
            <div className="flex gap-4 py-2">
                {variant === 'danger' && (
                    <div className="h-10 w-10 rounded-full bg-red-50 dark:bg-red-950/50 text-red-600 flex items-center justify-center shrink-0">
                        <AlertTriangle className="h-5 w-5" />
                    </div>
                )}
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{description}</p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
                <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    disabled={loading}
                    className="px-4 py-2 rounded-[8px] border border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    {cancelLabel}
                </button>
                <button
                    type="button"
                    onClick={onConfirm}
                    disabled={loading}
                    className={cn(
                        "px-4 py-2 rounded-[8px] text-sm font-semibold text-white transition-colors disabled:opacity-50",
                        variant === 'danger' ? "bg-red-600 hover:bg-red-700" : "bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    )}
                >
                    {loading ? 'Processing...' : confirmLabel}
                </button>
            </div>
        </Modal>
    );
}
function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(' ');
}
