import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import AuthLayout from '@/layouts/AuthLayout';
import { FormField } from '@/components/form/FormField';
import { TextInput } from '@/components/form/TextInput';
import { PasswordInput } from '@/components/form/PasswordInput';
import { Button } from '@/components/actions/Button';
import { Mail, Lock } from 'lucide-react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <AuthLayout title="Masuk ke akun Anda">
            <form onSubmit={submit} className="space-y-5">
                <FormField label="Email" error={errors.email}>
                    <TextInput
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="nama@domain.com"
                        leftIcon={<Mail className="h-4 w-4 text-zinc-400" />}
                    />
                </FormField>

                <FormField label="Password" error={errors.password}>
                    <PasswordInput
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="Masukkan password"
                        leftIcon={<Lock className="h-4 w-4 text-zinc-400" />}
                    />
                </FormField>

                <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            className="rounded border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 focus:ring-0 focus:ring-offset-0"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">Ingat saya</span>
                    </label>

                    <Link href="/forgot-password" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50">
                        Lupa password?
                    </Link>
                </div>

                <Button type="submit" className="w-full" loading={processing}>
                    Masuk
                </Button>

                <div className="text-center text-xs text-zinc-600 dark:text-zinc-400 pt-2">
                    Belum punya akun?{' '}
                    <Link href="/register" className="font-semibold text-zinc-900 dark:text-zinc-50 hover:underline">
                        Daftar di sini
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
