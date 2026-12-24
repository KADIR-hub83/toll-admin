'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/api';
import { BoothsPanel, DashboardView, EmployeesPanel, TransactionsPanel } from '@/components/tenant';
import { Alert, Card, PageHead, Table, cx, dt, useData } from '@/components/ui';

export default function MerchantDetail() {
  const { id } = useParams<{ id: string }>(); const base = `/admin/merchants/${id}`; const [tab, setTab] = useState('Overview');
  const logins = useData(() => api(`/admin/merchants/${id}/logins`), [id]);
  return <>
    <PageHead title="Merchant details" sub="You have the same booth, employee and report tools as the merchant." />
    <div className="mb-5 flex flex-wrap gap-2">{['Overview', 'Booths', 'Employees', 'Transactions', 'Login history'].map(t => <button key={t} onClick={() => setTab(t)} className={cx('btn', tab === t ? 'btn-primary' : 'btn-ghost')}>{t}</button>)}</div>
    {tab === 'Overview' && <DashboardView base={base} />}{tab === 'Booths' && <BoothsPanel base={base} />}{tab === 'Employees' && <EmployeesPanel base={base} />}{tab === 'Transactions' && <TransactionsPanel base={base} />}
    {tab === 'Login history' && <Card><Alert>{logins.error}</Alert><Table head={['Username', 'Result', 'IP', 'Time (IST)']} empty="No sign-ins recorded.">{(logins.data || []).map((l: any, i: number) => <tr key={i}><td>{l.username}</td><td>{l.success ? 'Signed in' : 'Failed'}</td><td>{l.ip}</td><td>{dt(l.created_at)}</td></tr>)}</Table></Card>}
  </>;
}
