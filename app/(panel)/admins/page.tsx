// 'use client';
// import React, { useState } from 'react';
// import { api } from '@/lib/api';
// import { Alert, Badge, Card, Field, Modal, PageHead, Table, dt, useData } from '@/components/ui';

// const PERMS = ['merchants.view', 'merchants.manage', 'revenue.view', 'subscriptions.manage', 'booths.manage', 'employees.manage'];
// export default function Admins() {
//   const { data, error, reload } = useData(() => api('/admin/admins')); const presets = useData(() => api('/admin/admins/presets'));
//   const [m, setM] = useState<any>(null); const [err, setErr] = useState(''); const [perms, setPerms] = useState<string[]>([]); const [logins, setLogins] = useState<any>(null);
//   const pick = (title: string) => setPerms(presets.data?.[title] || []);
//   const submit = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as any; setErr('');
//     try {
//       if (m.mode === 'create') await api('/admin/admins', { method: 'POST', body: { ...f, permissions: perms } });
//       else await api(`/admin/admins/${m.row.id}`, { method: 'PATCH', body: { title: f.title, permissions: perms, password: f.password || undefined } });
//       setM(null); reload();
//     } catch (x: any) { setErr(x.message); } };
//   const toggle = async (a: any) => { await api(`/admin/admins/${a.id}`, { method: 'PATCH', body: { status: a.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } }); reload(); };
//   const open = (mode: string, row: any = {}) => { setErr(''); setPerms(row.permissions || presets.data?.['Admin'] || []); setM({ mode, row }); };
//   return <>
//     <PageHead title="Administrators" sub="Only the Super Admin sees this page. The server enforces it too." action={<button className="btn btn-primary" onClick={() => open('create')}>Add administrator</button>} />
//     <Alert>{error}</Alert>
//     <Card><Table head={['Name', 'Username', 'Role', 'Permissions', 'Status', '']}>
//       {(data || []).map((a: any) => <tr key={a.id}><td>{a.name}</td><td>{a.username}</td><td>{a.title}</td><td className="max-w-xs truncate text-muted">{a.role === 'SUPER_ADMIN' ? 'Everything' : a.permissions.join(', ') || 'None'}</td><td><Badge v={a.status} /></td>
//         <td className="space-x-2 text-right">{a.role !== 'SUPER_ADMIN' && <><button className="btn btn-ghost !py-1" onClick={() => open('edit', a)}>Edit role</button><button className={'btn !py-1 ' + (a.status === 'ACTIVE' ? 'btn-danger' : 'btn-ghost')} onClick={() => toggle(a)}>{a.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}</button></>}
//           <button className="btn btn-ghost !py-1" onClick={async () => setLogins(await api(`/admin/admins/${a.id}/logins`))}>Logins</button></td></tr>)}
//     </Table></Card>
//     {m && <Modal title={m.mode === 'create' ? 'Add administrator' : `Edit ${m.row.name}`} onClose={() => setM(null)}><form onSubmit={submit} className="space-y-3"><Alert>{err}</Alert>
//       {m.mode === 'create' && <><Field label="Full name"><input name="name" required className="input" /></Field><Field label="Username"><input name="username" required minLength={4} className="input" /></Field></>}
//       <Field label="Role"><select name="title" defaultValue={m.row.title || 'Admin'} onChange={e => pick(e.target.value)} className="input">{Object.keys(presets.data || {}).map(k => <option key={k}>{k}</option>)}</select></Field>
//       <fieldset><legend className="mb-1 text-xs font-medium text-muted">Permissions</legend><div className="grid grid-cols-2 gap-1">{PERMS.map(p => <label key={p} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={perms.includes(p)} onChange={e => setPerms(e.target.checked ? [...perms, p] : perms.filter(x => x !== p))} />{p}</label>)}</div></fieldset>
//       <Field label={m.mode === 'create' ? 'Initial password' : 'New password (leave blank to keep)'}><input name="password" type="password" required={m.mode === 'create'} minLength={8} autoComplete="new-password" className="input" /></Field>
//       <button className="btn btn-primary w-full">Save</button></form></Modal>}
//     {logins && <Modal title="Login history" onClose={() => setLogins(null)}><Table head={['Result', 'IP', 'Time (IST)']} empty="No sign-ins yet.">{logins.map((l: any, i: number) => <tr key={i}><td>{l.success ? 'Signed in' : 'Failed'}</td><td>{l.ip}</td><td>{dt(l.created_at)}</td></tr>)}</Table></Modal>}
//   </>;
// }





'use client';
import React, { useState } from 'react';
import { api } from '@/lib/api';
import { Alert, Badge, Card, Field, Modal, PageHead, Table, dt, useData } from '@/components/ui';

const PERMS = ['merchants.view', 'merchants.manage', 'revenue.view', 'subscriptions.manage', 'booths.manage', 'employees.manage'];
export default function Admins() {
  const { data, error, reload } = useData(() => api('/admin/admins')); const presets = useData(() => api('/admin/admins/presets'));
  const [m, setM] = useState<any>(null); const [err, setErr] = useState(''); const [perms, setPerms] = useState<string[]>([]); const [logins, setLogins] = useState<any>(null);
  const pick = (title: string) => setPerms(presets.data?.[title] || []);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as any; setErr('');
    try {
      if (m.mode === 'create') await api('/admin/admins', { method: 'POST', body: { ...f, permissions: perms } });
      else await api(`/admin/admins/${m.row.id}`, { method: 'PATCH', body: { title: f.title, permissions: perms, password: f.password || undefined } });
      setM(null); reload();
    } catch (x: any) { setErr(x.message); } };
  const toggle = async (a: any) => { await api(`/admin/admins/${a.id}`, { method: 'PATCH', body: { status: a.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } }); reload(); };
  const open = (mode: string, row: any = {}) => { setErr(''); setPerms(row.permissions || presets.data?.['Admin'] || []); setM({ mode, row }); };
  return <>
    <PageHead title="Administrators" sub="Only the Super Admin sees this page. The server enforces it too." action={<button className="btn btn-primary" onClick={() => open('create')}>Add administrator</button>} />
    <Alert>{error}</Alert>
    <Card><Table head={['Name', 'Username', 'Role', 'Permissions', 'Status', '']}>
      {(data || []).map((a: any) => <tr key={a.id}><td>{a.name}</td><td>{a.username}</td><td>{a.title}</td><td className="max-w-xs truncate text-muted">{a.role === 'SUPER_ADMIN' ? 'Everything' : a.permissions.join(', ') || 'None'}</td><td><Badge v={a.status} /></td>
        <td className="space-x-2 text-right">{a.role !== 'SUPER_ADMIN' && <><button className="btn btn-ghost !py-1" onClick={() => open('edit', a)}>Edit role</button><button className={'btn !py-1 ' + (a.status === 'ACTIVE' ? 'btn-danger' : 'btn-ghost')} onClick={() => toggle(a)}>{a.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}</button></>}
          <button className="btn btn-ghost !py-1" onClick={async () => setLogins(await api(`/admin/admins/${a.id}/logins`))}>Logins</button></td></tr>)}
    </Table></Card>
    {m && <Modal title={m.mode === 'create' ? 'Add administrator' : `Edit ${m.row.name}`} onClose={() => setM(null)}><form onSubmit={submit} className="space-y-3"><Alert>{err}</Alert>
      {m.mode === 'create' && <><Field label="Full name"><input name="name" required className="input" /></Field><Field label="Username"><input name="username" required minLength={4} className="input" /></Field></>}
      <Field label="Role"><select name="title" defaultValue={m.row.title || 'Admin'} onChange={e => pick(e.target.value)} className="input">{Object.keys(presets.data || {}).map(k => <option key={k}>{k}</option>)}</select></Field>
      <fieldset><legend className="mb-1 text-xs font-medium text-muted">Permissions</legend><div className="grid grid-cols-2 gap-1">{PERMS.map(p => <label key={p} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={perms.includes(p)} onChange={e => setPerms(e.target.checked ? [...perms, p] : perms.filter(x => x !== p))} />{p}</label>)}</div></fieldset>
      <Field label={m.mode === 'create' ? 'Initial password' : 'New password (leave blank to keep)'}><input name="password" type="password" required={m.mode === 'create'} minLength={3} autoComplete="new-password" className="input" /></Field>
      <button className="btn btn-primary w-full">Save</button></form></Modal>}
    {logins && <Modal title="Login history" onClose={() => setLogins(null)}><Table head={['Result', 'IP', 'Time (IST)']} empty="No sign-ins yet.">{logins.map((l: any, i: number) => <tr key={i}><td>{l.success ? 'Signed in' : 'Failed'}</td><td>{l.ip}</td><td>{dt(l.created_at)}</td></tr>)}</Table></Modal>}
  </>;
}