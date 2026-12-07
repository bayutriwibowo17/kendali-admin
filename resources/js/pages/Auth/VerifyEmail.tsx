import React from 'react';
import AuthLayout from '@/layouts/AuthLayout';
import { Button } from '@/components/actions/Button';
import { MailCheck } from 'lucide-react';
import { router } from '@inertiajs/react';

export default function VerifyEmail() {
    return (
        <AuthLayout title="Verifikasi Email Anda">
            <div className="text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600">
                    <MailCheck className="h-6 w-6" />
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Terima kasih telah mendaftar! Kode verifikasi OTP telah dikirimkan ke email Anda. (Implementasi penuh di M05).
                </p>
                <Button variant="outline" className="w-full" onClick={() => router.post('/logout')}>
                    Keluar / Kembali ke Login
                </Button>
            </div>
        </AuthLayout>
    );
}
