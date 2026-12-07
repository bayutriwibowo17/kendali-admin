import React, { useState } from 'react';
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
import { Mail, User, Layers, ShieldCheck, Activity } from 'lucide-react';

import { Card } from '@/components/data/Card';
import { StatCard } from '@/components/data/StatCard';
import { StatusBadge } from '@/components/data/StatusBadge';
import { Avatar } from '@/components/data/Avatar';
import { DataTable } from '@/components/data/DataTable';
import { Pagination } from '@/components/data/Pagination';

import { Modal } from '@/components/feedback/Modal';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';
import { Drawer } from '@/components/feedback/Drawer';
import { Alert } from '@/components/feedback/Alert';
import { Spinner, Skeleton } from '@/components/feedback/Spinner';
import { flash } from '@/lib/flash';

import { Button } from '@/components/actions/Button';
import { RowActions } from '@/components/actions/RowActions';
import { CopyButton, DeleteButton } from '@/components/actions/CopyButton';
import { CommandPalette } from '@/components/actions/CommandPalette';

export default function ComponentShowcase() {
    const [searchValue, setSearchValue] = useState('');
    const [selectValue, setSelectValue] = useState('');
    const [radioValue, setRadioValue] = useState('option1');
    const [checkboxVal, setCheckboxVal] = useState(false);
    const [switchVal, setSwitchVal] = useState(false);
    const [dateVal, setDateVal] = useState<Date | undefined>(new Date());

    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [page, setPage] = useState(1);

    const dummyTableData = [
        { id: 1, name: 'Alice Freeman', role: 'Administrator', status: 'active' },
        { id: 2, name: 'Bob Smith', role: 'Manager', status: 'pending' },
        { id: 3, name: 'Charlie Brown', role: 'Operator', status: 'suspended' },
    ];

    return (
        <AppLayout>
            <CommandPalette />
            <PageHeader 
                title="Component Library" 
                description="Complete showcase of generic Form, Data, Feedback, and Action components."
                breadcrumb={[{ label: 'Components' }]}
            />

            <div className="space-y-10">
                {/* 1. Form Components */}
                <section className="space-y-6">
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">1. Form Components</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card title="Input Fields">
                            <div className="space-y-4">
                                <FormField label="Standard Input" hint="Helpful text hint">
                                    <TextInput placeholder="Enter text..." leftIcon={<User className="h-4 w-4" />} />
                                </FormField>
                                <FormField label="Password Input">
                                    <PasswordInput placeholder="••••••••" />
                                </FormField>
                                <FormField label="Search Input">
                                    <SearchInput value={searchValue} onChange={setSearchValue} onClear={() => setSearchValue('')} />
                                </FormField>
                            </div>
                        </Card>

                        <Card title="Selection & Toggles">
                            <div className="space-y-4">
                                <FormField label="Select Box">
                                    <SelectField value={selectValue} onChange={setSelectValue} options={[{ label: 'Option A', value: 'a' }, { label: 'Option B', value: 'b' }]} />
                                </FormField>
                                <FormField label="Date Field">
                                    <DateField date={dateVal} onSelect={setDateVal} />
                                </FormField>
                                <SwitchField label="Enable Push Notifications" checked={switchVal} onChange={setSwitchVal} />
                                <CheckboxField label="Accept License Terms" checked={checkboxVal} onChange={setCheckboxVal} />
                            </div>
                        </Card>
                    </div>
                </section>

                {/* 2. Data Display Components */}
                <section className="space-y-6">
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">2. Data Display</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <StatCard title="Total Revenue" value="$45,231" trend="+12.5%" trendDirection="up" icon={<Layers className="h-5 w-5" />} />
                        <StatCard title="Active Sessions" value="1,204" trend="-3.2%" trendDirection="down" icon={<Activity className="h-5 w-5" />} />
                        <StatCard title="System Health" value="99.9%" trend="Optimal" trendDirection="neutral" icon={<ShieldCheck className="h-5 w-5" />} />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <StatusBadge status="active" />
                        <StatusBadge status="pending" />
                        <StatusBadge status="suspended" />
                        <StatusBadge status="verified" />
                        <Avatar name="Kendali Admin" size="sm" />
                        <Avatar name="Kendali Admin" size="md" />
                        <Avatar name="Kendali Admin" size="lg" />
                    </div>

                    <DataTable 
                        columns={[
                            { header: 'ID', accessor: 'id' },
                            { header: 'User', accessor: 'name' },
                            { header: 'Role', accessor: 'role' },
                            { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
                            { header: 'Actions', accessor: 'actions', cell: () => <RowActions onView={() => flash.info('View details')} onEdit={() => flash.info('Edit clicked')} onDelete={() => flash.error('Delete clicked')} /> }
                        ]}
                        data={dummyTableData}
                        total={3}
                        page={page}
                        perPage={5}
                        onPageChange={setPage}
                    />
                </section>

                {/* 3. Feedback & Overlay */}
                <section className="space-y-6">
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">3. Feedback & Overlays</h2>
                    
                    <div className="space-y-4">
                        <Alert variant="info" title="System Announcement">A new feature release is scheduled for midnight.</Alert>
                        <Alert variant="success" title="Success">Data synchronized with remote server.</Alert>
                        <Alert variant="error" title="Connection Error">Failed to reach local API endpoint.</Alert>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
                        <Button variant="secondary" onClick={() => setConfirmOpen(true)}>Open Confirm Dialog</Button>
                        <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
                        <Button variant="ghost" onClick={() => flash.success('Action recorded successfully!')}>Trigger Toast</Button>
                        <div className="flex items-center gap-2">
                            <Spinner />
                            <Skeleton className="h-8 w-24" />
                        </div>
                    </div>
                </section>

                {/* 4. Action Components */}
                <section className="space-y-6">
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">4. Action Buttons & Commands</h2>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button variant="default">Primary</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>
                        <Button variant="destructive">Destructive</Button>
                        <Button loading>Loading</Button>
                        <CopyButton value="https://kendali.test/api/v1/token" />
                        <DeleteButton onDelete={() => flash.error('Deleted item permanently')} />
                    </div>
                </section>
            </div>

            {/* Modals & Overlays */}
            <Modal open={modalOpen} onOpenChange={setModalOpen} title="Sample Modal Title" description="Modal content container for actions or forms.">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">This modal supports keyboard Escape dismissal, smooth focus trapping, and custom footers.</p>
            </Modal>

            <ConfirmDialog 
                open={confirmOpen} 
                onOpenChange={setConfirmOpen} 
                title="Confirm Critical Action" 
                description="This will affect system configuration. Do you wish to continue?" 
                variant="danger"
                onConfirm={() => { flash.success('Confirmed'); setConfirmOpen(false); }} 
            />

            <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Quick Settings Drawer">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Drawer panel sliding in from the right edge for secondary content.</p>
            </Drawer>
        </AppLayout>
    );
}
