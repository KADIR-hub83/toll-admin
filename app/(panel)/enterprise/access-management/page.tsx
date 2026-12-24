'use client';

import { useCallback, useEffect, useState } from 'react';
import { ShieldCheck, RefreshCw, Save, Search } from 'lucide-react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

type User = {
  _id: string;
  id?: string;
  name?: string;
  username?: string;
  email?: string;
  mobile?: string;
  role?: string;
  access_profile?: string;
  permissions?: string[];
};

export default function AccessManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [selected, setSelected] = useState<User | null>(null);
  const [profile, setProfile] = useState('TOLLER');
  const [permissions, setPermissions] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // These keys must match backend API permission middleware exactly.
  const permissionOptions = [
    'dashboard.view',
    'merchants.view', 'merchants.manage',
    'plazas.view', 'plazas.manage',
    'booths.view', 'booths.manage',
    'employees.view', 'employees.manage',
    'transactions.create', 'transactions.view', 'transactions.view.own',
    'reports.view', 'revenue.view',
    'shifts.view', 'shifts.manage',
    'shifts.view.own', 'shifts.manage.own',
    'attendance.view', 'attendance.manage',
    'attendance.checkin', 'attendance.checkout',
    'handover.create', 'handover.approve',
    'reconciliation.view', 'reconciliation.prepare', 'reconciliation.approve',
    'refunds.view', 'refunds.approve',
    'alerts.view', 'audit.view',
    'settings.manage', 'offline.sync'
  ];

  const call = async (path: string, options: RequestInit = {}) => {
    const response = await fetch(API + path, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Request failed');
    return data;
  };

  const refresh = useCallback(async () => {
    setLoading(true);
    setMessage('');
    try {
      const [u, p] = await Promise.all([
        call('/admin/enterprise/access/users'),
        call('/admin/enterprise/access/profiles')
      ]);
      setUsers(Array.isArray(u) ? u : u.rows || u.users || []);
      setProfiles(Array.isArray(p) ? p : p.profiles || []);
    } catch (error: any) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  function choose(user: User) {
    setSelected(user);
    setProfile(user.access_profile || (
      user.role === 'ADMIN' ? 'ADMIN' :
      user.role === 'MERCHANT' ? 'MERCHANT' : 'TOLLER'
    ));
    setPermissions(user.permissions || []);
    setMessage('');
  }

  async function save() {
    if (!selected) return;
    setSaving(true);
    setMessage('');
    try {
      const id = selected._id || selected.id;
      await call(`/admin/enterprise/access/users/${id}/profile`, {
        method: 'PATCH',
        body: JSON.stringify({ profile })
      });
      await call(`/admin/enterprise/access/users/${id}/permissions`, {
        method: 'PATCH',
        body: JSON.stringify({ permissions })
      });
      setMessage('Access profile and permissions saved.');
      await refresh();
    } catch (error: any) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  const filtered = users.filter(user =>
    [user.name, user.username, user.email, user.mobile, user.role]
      .filter(Boolean).join(' ').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="space-y-6 p-4 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <ShieldCheck className="text-amber-500" /> Access Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage employee profiles and module permissions.
          </p>
        </div>
        <button onClick={refresh} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {message && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
          {message}
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]">
        <section className="rounded-xl border border-white/10 bg-black/10 p-4">
          <div className="mb-4 flex items-center gap-2 rounded-lg border px-3">
            <Search size={16} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full bg-transparent py-3 text-sm outline-none"
            />
          </div>
          <div className="max-h-[650px] space-y-2 overflow-auto">
            {loading && <p className="p-3 text-sm text-gray-500">Loading users...</p>}
            {!loading && filtered.map(user => (
              <button
                key={user._id || user.id}
                onClick={() => choose(user)}
                className={`w-full rounded-lg border p-3 text-left ${
                  selected?._id === user._id
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-white/10 hover:bg-white/5'
                }`}
              >
                <div className="font-medium">{user.name || user.username || 'Unnamed user'}</div>
                <div className="mt-1 text-xs text-gray-500">
                  {user.email || user.mobile || user.username || ''}
                </div>
                <div className="mt-2 text-xs text-amber-500">
                  {user.access_profile || user.role || 'No profile'}
                </div>
              </button>
            ))}
            {!loading && filtered.length === 0 && (
              <p className="p-4 text-sm text-gray-500">No users found.</p>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-black/10 p-4">
          {!selected ? (
            <div className="flex min-h-64 items-center justify-center text-sm text-gray-500">
              Select a user to manage access.
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold">
                {selected.name || selected.username}
              </h2>
              <p className="mb-5 text-xs text-gray-500">
                {selected.role} · {selected.email || selected.mobile || ''}
              </p>

              <label className="mb-2 block text-sm font-medium">Access Profile</label>
              <select
                value={profile}
                onChange={e => setProfile(e.target.value)}
                className="mb-6 w-full rounded-lg border border-white/10 bg-transparent p-3"
              >
                {['ADMIN', 'SUB_ADMIN', 'MERCHANT', 'SUPERVISOR', 'TOLLER'].map(item => (
                  <option key={item} value={item}>{item.replace('_', ' ')}</option>
                ))}
              </select>

              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold">Module Permissions</h3>
                <span className="text-xs text-gray-500">{permissions.length} selected</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {permissionOptions.map(permission => (
                  <label key={permission} className="flex items-center gap-2 rounded-lg border border-white/10 p-3 text-sm">
                    <input
                      type="checkbox"
                      checked={permissions.includes(permission)}
                      onChange={e => setPermissions(old =>
                        e.target.checked
                          ? [...old, permission]
                          : old.filter(item => item !== permission)
                      )}
                    />
                    <span>{permission.replaceAll('.', ' · ').replaceAll('_', ' ')}</span>
                  </label>
                ))}
              </div>

              <button
                onClick={save}
                disabled={saving}
                className="mt-6 flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 font-semibold text-black disabled:opacity-50"
              >
                <Save size={16} /> {saving ? 'Saving...' : 'Save Access'}
              </button>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
