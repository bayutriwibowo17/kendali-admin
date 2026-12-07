import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface OtpInputProps {
    length?: number;
    onComplete?: (code: string) => void;
    error?: boolean;
}

export function OtpInput({ length = 6, onComplete, error }: OtpInputProps) {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
    const [timeLeft, setTimeLeft] = useState(60);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [timeLeft]);

    const handleChange = (value: string, index: number) => {
        const val = value.replace(/[^0-9]/g, '');
        if (!val) return;

        const newOtp = [...otp];
        newOtp[index] = val[val.length - 1];
        setOtp(newOtp);

        if (index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1]?.focus();
        }

        const combined = newOtp.join('');
        if (combined.length === length && onComplete) {
            onComplete(combined);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace') {
            if (otp[index]) {
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);
            } else if (index > 0 && inputRefs.current[index - 1]) {
                inputRefs.current[index - 1]?.focus();
                const newOtp = [...otp];
                newOtp[index - 1] = '';
                setOtp(newOtp);
            }
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
        const newOtp = [...otp];
        for (let i = 0; i < pasteData.length; i++) {
            newOtp[i] = pasteData[i];
        }
        setOtp(newOtp);
        if (pasteData.length === length && onComplete) {
            onComplete(pasteData);
        }
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={el => inputRefs.current[index] = el}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={e => handleChange(e.target.value, index)}
                        onKeyDown={e => handleKeyDown(e, index)}
                        onPaste={handlePaste}
                        className={cn(
                            "h-12 w-12 text-center text-lg font-bold rounded-[8px] border bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all",
                            error ? "border-red-500" : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                        )}
                    />
                ))}
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span>Resend code in <strong className="text-zinc-900 dark:text-zinc-50">{timeLeft}s</strong></span>
                {timeLeft === 0 && (
                    <button 
                        type="button" 
                        onClick={() => setTimeLeft(60)} 
                        className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                        Resend Code
                    </button>
                )}
            </div>
        </div>
    );
}
