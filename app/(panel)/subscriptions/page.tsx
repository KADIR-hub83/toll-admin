'use client';
import React, { useState } from 'react';
import { api } from '@/lib/api';
import { Alert, Badge, Card, Countdown, Field, Modal, PageHead, Table, dt, money, useData, useUser } from '@/components/ui';

export default function Subscriptions() {
  const u = useUser(); const can = u.role === 'SUPER_ADMIN' || Array.isArray(u?.permissions) && u.permissions.includes('subscriptions.manage');
  const subs = useData(() => api('/admin/subscriptions')); const plans = useData(() => api('/admin/plans'));
  const [m, setM] = useState<any>(null); const [err, setErr] = useState(''); const [hist, setHist] = useState<any>(null);
  const act = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as any; setErr('');
    try {
      if (m.kind === 'plan') await api('/admin/plans', { method: 'POST', body: f });
      else await api(`/admin/subscriptions/${m.row.merchant_id}`, { method: 'POST', body: { action: m.kind, planId: f.planId || undefined, days: f.days ? Number(f.days) : undefined, startsAt: f.startsAt ? new Date(f.startsAt).toISOString() : undefined } });
      setM(null); subs.reload(); plans.reload();
    } catch (x: any) { setErr(x.message); } };
  const quick = async (row: any, action: string) => { await api(`/admin/subscriptions/${row.merchant_id}`, { method: 'POST', body: { action } }); subs.reload(); };
  const openHist = async (row: any) => setHist({ row, items: await api(`/admin/subscriptions/${row.merchant_id}/history`) });
  return <>
    <PageHead title="Subscriptions" sub="Expiry is enforced by the server. The moment a subscription ends, every booth of that merchant stops collecting." action={can && <button className="btn btn-ghost" onClick={() => { setErr(''); setM({ kind: 'plan' }); }}>New plan</button>} />
    <Alert>{subs.error || plans.error}</Alert>
    <div className="mb-4 flex flex-wrap gap-2 text-sm">{(plans.data || []).map((p: any) => <span key={p.id} className="rounded-full border border-line bg-panel px-3 py-1">{p.name}: {money(p.price)} · {p.duration_days} days</span>)}</div>
    <Card><Table head={['Merchant', 'Plan', 'Start', 'Expiry', 'Time remaining', 'Status', '']} empty="No merchants yet.">
      {(subs.data || []).map((s: any) => <tr key={s.merchant_id}><td className="font-semibold">{s.business_name}</td><td>{s.plan || '—'}</td><td>{dt(s.starts_at)}</td><td>{dt(s.expires_at)}</td>
        <td><Countdown key={s.merchant_id + s.expires_at} expiresAt={s.expires_at} serverTime={s.server_time} /></td><td><Badge v={s.status} /></td>
        <td className="space-x-2 text-right"><button className="btn btn-ghost !py-1" onClick={() => openHist(s)}>History</button>
          {can && <><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ kind: s.plan ? 'RENEW' : 'ASSIGN', row: s }); }}>{s.plan ? 'Renew' : 'Assign plan'}</button>
            {s.plan && <><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ kind: 'EXTEND', row: s }); }}>Extend</button>
              {s.suspended ? <button className="btn btn-ghost !py-1" onClick={() => quick(s, 'REACTIVATE')}>Reactivate</button> : <button className="btn btn-danger !py-1" onClick={() => quick(s, 'SUSPEND')}>Suspend</button>}</>}</>}</td></tr>)}
    </Table></Card>
    {m && <Modal title={m.kind === 'plan' ? 'New plan' : `${m.kind[0] + m.kind.slice(1).toLowerCase()}: ${m.row.business_name}`} onClose={() => setM(null)}><form onSubmit={act} className="space-y-3"><Alert>{err}</Alert>
      {m.kind === 'plan' && <><Field label="Plan name"><input name="name" required className="input" /></Field><Field label="Price (INR)"><input name="price" type="number" step="0.01" min="0" required className="input" /></Field><Field label="Duration (days)"><input name="durationDays" type="number" min="1" required className="input" /></Field></>}
      {(m.kind === 'ASSIGN' || m.kind === 'RENEW') && <><Field label="Plan"><select name="planId" required className="input">{(plans.data || []).map((p: any) => <option key={p.id} value={p.id}>{p.name} · {p.duration_days} days</option>)}</select></Field>
        <Field label="Custom start (optional)"><input name="startsAt" type="datetime-local" className="input" /></Field><Field label="Custom number of days (optional)"><input name="days" type="number" min="1" className="input" /></Field></>}
      {m.kind === 'EXTEND' && <Field label="Days to add"><input name="days" type="number" min="1" required className="input" /></Field>}
      <button className="btn btn-primary w-full">Confirm</button></form></Modal>}
    {hist && <Modal title={`History: ${hist.row.business_name}`} onClose={() => setHist(null)}><p className="mb-3 text-xs text-muted">Every change is recorded with the administrator, the old value and the new value. Records cannot be edited.</p>
      <Table head={['When (IST)', 'Action', 'By', 'New expiry']} empty="No changes yet.">{hist.items.map((h: any) => <tr key={h.id}><td>{dt(h.created_at)}</td><td>{h.action}</td><td>{h.admin_name}</td><td>{dt(h.new?.expires_at)}</td></tr>)}</Table></Modal>}
  </>;
}
