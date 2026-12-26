// 'use client';
// import Link from 'next/link';
// import React, { useState } from 'react';
// import { api } from '@/lib/api';
// import { Alert, Badge, Card, Field, Modal, PageHead, Table, dateOnly, useData, useUser } from '@/components/ui';

// export default function Merchants() {
//   const u = useUser(); const can = u.role === 'SUPER_ADMIN' || Array.isArray(u?.permissions) && u.permissions.includes('merchants.manage');
//   const { data, error, reload } = useData(() => api('/admin/merchants')); const [m, setM] = useState<any>(null); const [err, setErr] = useState('');
//   const submit = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as any; setErr('');
//     try {
//       if (m.mode === 'create') await api('/admin/merchants', { method: 'POST', body: f });
//       else if (m.mode === 'edit') { const { username, password, ...rest } = f; await api(`/admin/merchants/${m.row.id}`, { method: 'PATCH', body: rest }); }
//       else await api(`/admin/merchants/${m.row.id}/reset-password`, { method: 'POST', body: { password: f.password } });
//       setM(null); reload();
//     } catch (x: any) { setErr(x.message); } };
//   const setStatus = async (row: any, status: string) => { await api(`/admin/merchants/${row.id}`, { method: 'PATCH', body: { status } }); reload(); };
//   const archive = async (row: any) => { if (confirm(`Archive ${row.business_name}? Their history is kept, but nobody can sign in.`)) { await api(`/admin/merchants/${row.id}`, { method: 'DELETE' }); reload(); } };
//   const r = m?.row || {};
//   return <>
//     <PageHead title="Merchants" sub="Each merchant sees only their own booths, employees and collections." action={can && <button className="btn btn-primary" onClick={() => { setErr(''); setM({ mode: 'create', row: {} }); }}>Add merchant</button>} />
//     <Alert>{error}</Alert>
//     <Card><Table head={['Business', 'Contact', 'City', 'Booths', 'Employees', 'Account', 'Subscription', 'Expires', '']} empty="No merchants yet. Add the first one.">
//       {(data || []).map((x: any) => <tr key={x.id}><td><Link href={`/merchants/${x.id}`} className="font-semibold text-accent hover:underline">{x.business_name}</Link></td><td>{x.contact_person}<div className="text-xs text-muted">{x.mobile}</div></td><td>{x.city || '—'}</td><td className="num">{x.booths}</td><td className="num">{x.employees}</td><td><Badge v={x.status} /></td><td><Badge v={x.subscription_status} /></td><td>{dateOnly(x.expires_at)}</td>
//         <td className="space-x-2 text-right">{can && <><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ mode: 'edit', row: x }); }}>Edit</button><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ mode: 'pw', row: x }); }}>Reset password</button>
//           {x.status === 'ACTIVE' ? <button className="btn btn-danger !py-1" onClick={() => setStatus(x, 'SUSPENDED')}>Suspend</button> : <button className="btn btn-ghost !py-1" onClick={() => setStatus(x, 'ACTIVE')}>Activate</button>}<button className="btn btn-danger !py-1" onClick={() => archive(x)}>Archive</button></>}</td></tr>)}
//     </Table></Card>
//     {m && <Modal title={m.mode === 'create' ? 'Add merchant' : m.mode === 'edit' ? 'Edit merchant' : `Reset password: ${r.business_name}`} onClose={() => setM(null)}><form onSubmit={submit} className="space-y-3"><Alert>{err}</Alert>
//       {m.mode !== 'pw' && <><Field label="Business name"><input name="businessName" required defaultValue={r.business_name} className="input" /></Field>
//         <div className="grid grid-cols-2 gap-3"><Field label="Contact person"><input name="contactPerson" required defaultValue={r.contact_person} className="input" /></Field><Field label="Mobile"><input name="mobile" required pattern="[0-9]{10}" defaultValue={r.mobile} className="input" placeholder="10 digits" /></Field></div>
//         <Field label="Email"><input name="email" type="email" defaultValue={r.email} className="input" /></Field><Field label="Address"><input name="address" defaultValue={r.address} className="input" /></Field>
//         <div className="grid grid-cols-3 gap-3"><Field label="State"><input name="state" defaultValue={r.state} className="input" /></Field><Field label="City"><input name="city" defaultValue={r.city} className="input" /></Field><Field label="GST (optional)"><input name="gst" maxLength={15} defaultValue={r.gst} className="input" /></Field></div></>}
//       {m.mode === 'create' && <Field label="Login username"><input name="username" required minLength={4} className="input" /></Field>}
//       {m.mode !== 'edit' && <Field label={m.mode === 'pw' ? 'New password' : 'Initial password'}><input name="password" type="password" required minLength={8} autoComplete="new-password" className="input" /></Field>}
//       <button className="btn btn-primary w-full">Save</button></form></Modal>}
//   </>;
// }








'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { api } from '@/lib/api';
import { Alert, Badge, Card, Field, Modal, PageHead, Table, dateOnly, useData, useUser } from '@/components/ui';

export default function Merchants() {
  const u = useUser(); const can = u.role === 'SUPER_ADMIN' || Array.isArray(u?.permissions) && u.permissions.includes('merchants.manage');
  const { data, error, reload } = useData(() => api('/admin/merchants')); const [m, setM] = useState<any>(null); const [err, setErr] = useState('');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as any; setErr('');
    try {
      if (m.mode === 'create') await api('/admin/merchants', { method: 'POST', body: f });
      else if (m.mode === 'edit') { const { username, password, ...rest } = f; await api(`/admin/merchants/${m.row.id}`, { method: 'PATCH', body: rest }); }
      else await api(`/admin/merchants/${m.row.id}/reset-password`, { method: 'POST', body: { password: f.password } });
      setM(null); reload();
    } catch (x: any) { setErr(x.message); } };
  const setStatus = async (row: any, status: string) => { await api(`/admin/merchants/${row.id}`, { method: 'PATCH', body: { status } }); reload(); };
  const archive = async (row: any) => { if (confirm(`Archive ${row.business_name}? Their history is kept, but nobody can sign in.`)) { await api(`/admin/merchants/${row.id}`, { method: 'DELETE' }); reload(); } };
  const r = m?.row || {};
  return <>
    <PageHead title="Merchants" sub="Each merchant sees only their own booths, employees and collections." action={can && <button className="btn btn-primary" onClick={() => { setErr(''); setM({ mode: 'create', row: {} }); }}>Add merchant</button>} />
    <Alert>{error}</Alert>
    <Card><Table head={['Business', 'Contact', 'City', 'Booths', 'Employees', 'Account', 'Subscription', 'Expires', '']} empty="No merchants yet. Add the first one.">
      {(data || []).map((x: any) => <tr key={x.id}><td><Link href={`/merchants/${x.id}`} className="font-semibold text-accent hover:underline">{x.business_name}</Link></td><td>{x.contact_person}<div className="text-xs text-muted">{x.mobile}</div></td><td>{x.city || '—'}</td><td className="num">{x.booths}</td><td className="num">{x.employees}</td><td><Badge v={x.status} /></td><td><Badge v={x.subscription_status} /></td><td>{dateOnly(x.expires_at)}</td>
        <td className="space-x-2 text-right">{can && <><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ mode: 'edit', row: x }); }}>Edit</button><button className="btn btn-ghost !py-1" onClick={() => { setErr(''); setM({ mode: 'pw', row: x }); }}>Reset password</button>
          {x.status === 'ACTIVE' ? <button className="btn btn-danger !py-1" onClick={() => setStatus(x, 'SUSPENDED')}>Suspend</button> : <button className="btn btn-ghost !py-1" onClick={() => setStatus(x, 'ACTIVE')}>Activate</button>}<button className="btn btn-danger !py-1" onClick={() => archive(x)}>Archive</button></>}</td></tr>)}
    </Table></Card>
    {m && <Modal title={m.mode === 'create' ? 'Add merchant' : m.mode === 'edit' ? 'Edit merchant' : `Reset password: ${r.business_name}`} onClose={() => setM(null)}><form onSubmit={submit} className="space-y-3"><Alert>{err}</Alert>
      {m.mode !== 'pw' && <><Field label="Business name"><input name="businessName" required defaultValue={r.business_name} className="input" /></Field>
        <div className="grid grid-cols-2 gap-3"><Field label="Contact person"><input name="contactPerson" required defaultValue={r.contact_person} className="input" /></Field><Field label="Mobile"><input name="mobile" required pattern="[0-9]{10}" defaultValue={r.mobile} className="input" placeholder="10 digits" /></Field></div>
        <Field label="Email"><input name="email" type="email" defaultValue={r.email} className="input" /></Field><Field label="Address"><input name="address" defaultValue={r.address} className="input" /></Field>
        <div className="grid grid-cols-3 gap-3"><Field label="State"><input name="state" defaultValue={r.state} className="input" /></Field><Field label="City"><input name="city" defaultValue={r.city} className="input" /></Field><Field label="GST (optional)"><input name="gst" maxLength={15} defaultValue={r.gst} className="input" /></Field></div></>}
      {m.mode === 'create' && <Field label="Login username"><input name="username" required minLength={4} className="input" /></Field>}
      {m.mode !== 'edit' && <Field label={m.mode === 'pw' ? 'New password' : 'Initial password'}><input name="password" type="password" required minLength={3} autoComplete="new-password" className="input" /></Field>}
      <button className="btn btn-primary w-full">Save</button></form></Modal>}
  </>;
}