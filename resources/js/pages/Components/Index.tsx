import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { FormField } from '@/components/form/FormField';
import { TextInput } from '@/components/form/TextInput';
import { PasswordInput } from '@/components/form/PasswordInput';
import { OtpInput } from '@/components/form/OtpInput';
import { SelectField } from '@/components/form/SelectField';
import { CheckboxField } from '@/components/form/CheckboxField';
import { SwitchField } from '@/components/form/SwitchField';
import { RadioField } from '@/components/form/RadioField';
import { TextareaField } from '@/components/form/TextareaField';
import { DateField } from '@/components/form/DateField';
import { SearchInput } from '@/components/form/SearchInput';
import { Mail, User } from 'lucide-react';

export default function ComponentShowcase() {
    const [searchValue, setSearchValue] = React.useState('');
    const [selectValue, setSelectValue] = React.useState('');
    const [radioValue, setRadioValue] = React.useState('option1');
    const [checkboxVal, setCheckboxVal] = React.useState(false);
    const [switchVal, setSwitchVal] = React.useState(false);
    const [dateVal, setDateVal] = React.useState<Date | undefined>(new Date());

    return (
        <AppLayout>
            <PageHeader 
                title="Component Library" 
                description="Reusable form components and UI elements adhering to Kendali design system."
                breadcrumb={[{ label: 'Components' }]}
            />

            <div className="space-y-8">
                {/* Section 1: TextInput & Search */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
                    <h2 className="text-lg font-bold border-b border-zinc-100 dark:border-zinc-800 pb-3">Text & Search Inputs</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField label="Standard Text Input" hint="Enter your full legal name." required>
                            <TextInput placeholder="John Doe" leftIcon={<User className="h-4 w-4 text-zinc-400" />} />
                        </FormField>

                        <FormField label="Input with Error State" error="This field is required.">
                            <TextInput placeholder="invalid@example.com" error leftIcon={<Mail className="h-4 w-4 text-zinc-400" />} />
                        </FormField>

                        <FormField label="Search Input with Debounce">
                            <SearchInput 
                                value={searchValue} 
                                onChange={setSearchValue} 
                                onClear={() => setSearchValue('')} 
                                placeholder="Search records..." 
                            />
                        </FormField>

                        <FormField label="Disabled Input">
                            <TextInput placeholder="Readonly / Disabled" disabled />
                        </FormField>
                    </div>
                </div>

                {/* Section 2: Password & OTP */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
                    <h2 className="text-lg font-bold border-b border-zinc-100 dark:border-zinc-800 pb-3">Authentication Inputs</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField label="Password Input" hint="Must be at least 8 characters." required>
                            <PasswordInput placeholder="••••••••" />
                        </FormField>

                        <FormField label="OTP 6-Digit Verification" hint="Enter the code sent to your email." required>
                            <OtpInput length={6} onComplete={(code) => alert(`OTP Completed: ${code}`)} />
                        </FormField>
                    </div>
                </div>

                {/* Section 3: Select, Textarea & Date */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
                    <h2 className="text-lg font-bold border-b border-zinc-100 dark:border-zinc-800 pb-3">Selectors & Textareas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FormField label="Select Field" required>
                            <SelectField 
                                value={selectValue}
                                onChange={setSelectValue}
                                placeholder="Choose role..."
                                options={[
                                    { label: 'Administrator', value: 'admin' },
                                    { label: 'Manager', value: 'manager' },
                                    { label: 'Operator', value: 'operator' },
                                ]}
                            />
                        </FormField>

                        <FormField label="Date Picker">
                            <DateField date={dateVal} onSelect={setDateVal} />
                        </FormField>

                        <FormField label="Textarea Field" className="md:col-span-3">
                            <TextareaField placeholder="Enter detailed notes or description..." rows={4} />
                        </FormField>
                    </div>
                </div>

                {/* Section 4: Toggles, Checkboxes & Radios */}
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
                    <h2 className="text-lg font-bold border-b border-zinc-100 dark:border-zinc-800 pb-3">Toggles, Checkboxes & Radios</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-4">
                            <CheckboxField 
                                label="I agree to the terms and conditions" 
                                checked={checkboxVal} 
                                onChange={setCheckboxVal} 
                            />
                        </div>

                        <div className="space-y-4">
                            <SwitchField 
                                label="Enable two-factor authentication" 
                                description="Secure your account with 2FA."
                                checked={switchVal} 
                                onChange={setSwitchVal} 
                            />
                        </div>

                        <div className="space-y-4">
                            <RadioField 
                                label="Notification Preference" 
                                value={radioValue}
                                onChange={setRadioValue}
                                options={[
                                    { label: 'Instant Email', value: 'option1' },
                                    { label: 'Weekly Digest', value: 'option2' },
                                    { label: 'Disabled', value: 'option3' },
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
