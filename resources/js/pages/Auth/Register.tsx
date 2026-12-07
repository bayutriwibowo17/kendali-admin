import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import AuthLayout from '@/layouts/AuthLayout';
import { FormField } from '@/components/form/FormField';
import { TextInput } from '@/components/form/TextInput';
import { PasswordInput } from '@/components/form/PasswordInput';
import { Button } from '@/components/actions/Button';
import { Mail, User } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <AuthLayout title="Buat akun baru Anda">
            <form onSubmit={submit} className="space-y-5">
                <FormField label="Nama Lengkap" error={errors.name}>
                    <TextInput
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="John Doe"
                        leftIcon={<User className="h-4 w-4 text-zinc-400" />}
                    />
                </FormField>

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
                        placeholder="Minimal 8 karakter"
                    />
                </FormField>

                <FormField label="Konfirmasi Password" error={errors.password_confirmation}>
                    <PasswordInput
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        placeholder="Ulangi password"
                    />
                </FormField>

                <Button type="submit" className="w-full" loading={processing}>
                    Daftar Sekarang
                </Button>

                <div className="text-center text-xs text-zinc-600 dark:text-zinc-400 pt-2">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="font-semibold text-zinc-900 dark:text-zinc-50 hover:underline">
                        Masuk di sini
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
