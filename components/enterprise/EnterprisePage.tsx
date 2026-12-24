'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, RefreshCw, Search, Download,
  TrendingUp, Users, Building2, IndianRupee, ShieldCheck
} from 'lucide-react';

const API = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1')
  .replace(/\/$/, '');

type Config = {
  title: string;
  endpoint: string;
  description: string;
  report?: boolean;
};

const CONFIG: Record<string, Config> = {
  dashboard: {
    title: 'Global Analytics',
    endpoint: '/admin/enterprise/dashboard',
    description: 'Global toll network performance and collection overview.'
  },
  financials: {
    title: 'Merchant Financials',
    endpoint: '/admin/enterprise/merchant-financials',
    description: 'Merchant-wise collections and financial performance.'
  },
  reconciliation: {
    title: 'Cash Reconciliation',
    endpoint: '/admin/enterprise/reconciliation',
    description: 'Review cash collection and settlement discrepancies.'
  },
  handovers: {
    title: 'Cash Handovers',
    endpoint: '/admin/enterprise/handovers',
    description: 'Monitor employee and supervisor cash handovers.'
  },
  refunds: {
    title: 'Refund Monitoring',
    endpoint: '/admin/enterprise/refunds',
    description: 'Monitor refund requests and their approval status.'
  },
  alerts: {
    title: 'Global Alerts',
    endpoint: '/admin/enterprise/alerts',
    description: 'System alerts, operational issues and pending actions.'
  },
  audit: {
    title: 'Audit & Security Logs',
    endpoint: '/admin/enterprise/audit-logs',
    description: 'Track administrative actions and sensitive changes.'
  },
  reports: {
    title: 'Advanced Transaction Reports',
    endpoint: '/admin/enterprise/reports/transactions',
    description: 'Search and export transaction records.',
    report: true
  }
};

function rowsFrom(value: any): any[] {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'object') return [];
  for (const key of ['rows', 'items', 'transactions', 'merchants', 'data', 'results', 'records']) {
    if (Array.isArray(value[key])) return value[key];
  }
  return [];
}

function display(value: any): string {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'object') {
    if (value.name) return String(value.name);
    if (value._id) return String(value._id);
    return JSON.stringify(value);
  }
  return String(value);
}

function money(value: any): string {
  const number = Number(value);
  return Number.isFinite(number)
    ? number.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })
    : display(value);
}

function downloadCsv(rows: any[], filename: string) {
  if (!rows.length) return;
  const keys = Array.from(new Set(rows.flatMap(row => Object.keys(row || {}))));
  const cell = (value: any) => {
    const text = value && typeof value === 'object' ? JSON.stringify(value) : String(value ?? '');
    return `"${text.replace(/"/g, '""')}"`;
  };
  const csv = [keys.map(cell).join(','), ...rows.map(row => keys.map(key => cell(row[key])).join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function Stat({ label, value, icon: Icon }: any) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>{label}</span><Icon size={18} />
      </div>
      <div className="mt-3 break-words text-2xl font-semibold text-white">{display(value)}</div>
    </div>
  );
}

export default function EnterprisePage({ page }: { page: string }) {
  const config = CONFIG[page];
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!config) return;
    setRefreshing(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const suffix = params.toString() ? `?${params.toString()}` : '';
      const response = await fetch(`${API}${config.endpoint}${suffix}`, {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || result.message || `Request failed (${response.status})`);
      setData(result);
    } catch (err: any) {
      setError(err?.message || 'Unable to load information.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [config, from, to]);

  useEffect(() => { load(); }, [load]);

  const rows = useMemo(() => {
    const source = rowsFrom(data);
    if (!search.trim()) return source;
    const term = search.toLowerCase();
    return source.filter(row => JSON.stringify(row).toLowerCase().includes(term));
  }, [data, search]);

  const stats = useMemo(() => {
    if (!data || typeof data !== 'object') return [];
    const source = data.summary || data.stats || data;
    if (!source || typeof source !== 'object' || Array.isArray(source)) return [];
    return Object.entries(source)
      .filter(([, value]) => value === null || ['string', 'number', 'boolean'].includes(typeof value))
      .slice(0, 8);
  }, [data]);

  if (!config) return <div className="p-6 text-red-400">Unknown enterprise page.</div>;

  return (
    <main className="space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-amber-400">
            <ShieldCheck size={15} /> Super Admin / Enterprise
          </div>
          <h1 className="text-2xl font-semibold text-white">{config.title}</h1>
          <p className="mt-1 text-sm text-gray-400">{config.description}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white hover:bg-white/10 disabled:opacity-50">
            <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} /> Refresh
          </button>
          <button onClick={() => downloadCsv(rows, `${page}-report.csv`)} disabled={!rows.length}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-black disabled:opacity-40">
            <Download size={15} /> Export CSV
          </button>
        </div>
      </div>

      {config.report && (
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">
          <label className="text-xs text-gray-400">From date
            <input type="date" value={from} onChange={e => setFrom(e.target.value)}
              className="mt-1 block rounded-lg border border-white/10 bg-[#171717] px-3 py-2 text-sm text-white" />
          </label>
          <label className="text-xs text-gray-400">To date
            <input type="date" value={to} onChange={e => setTo(e.target.value)}
              className="mt-1 block rounded-lg border border-white/10 bg-[#171717] px-3 py-2 text-sm text-white" />
          </label>
          <button onClick={load} className="rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15">Apply filters</button>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <div><b>Could not load this section.</b><p className="mt-1">{error}</p></div>
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-white/10 p-8 text-center text-sm text-gray-400">Loading enterprise data…</div>
      ) : (
        <>
          {stats.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(([key, value]) => (
                <Stat key={key} label={key.replace(/_/g, ' ')} value={typeof value === 'number' && /collection|revenue|amount|cash/i.test(key) ? money(value) : value}
                  icon={/merchant/i.test(key) ? Building2 : /employee|toller|user/i.test(key) ? Users : /collection|revenue|amount|cash/i.test(key) ? IndianRupee : TrendingUp} />
              ))}
            </div>
          )}

          {page === 'dashboard' && data && (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <h2 className="mb-3 font-semibold text-white">Dashboard response</h2>
                <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-all text-xs text-gray-400">{JSON.stringify(data, null, 2)}</pre>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <h2 className="mb-3 flex items-center gap-2 font-semibold text-white"><Activity size={17} /> Operational overview</h2>
                <p className="text-sm text-gray-400">Live totals and operational metrics returned by the central backend are shown above. Use the detailed sections to review merchants, settlements, refunds and audit activity.</p>
              </div>
            </div>
          )}

          <section className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">
              <div>
                <h2 className="font-semibold text-white">Records</h2>
                <p className="mt-1 text-xs text-gray-500">{rows.length} records shown</p>
              </div>
              <div className="relative min-w-52">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search records…"
                  className="w-full rounded-lg border border-white/10 bg-black/20 py-2 pl-9 pr-3 text-sm text-white outline-none focus:border-amber-500/50" />
              </div>
            </div>
            {rows.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-white/[0.035] text-xs uppercase text-gray-500">
                    <tr>{Array.from(new Set(rows.slice(0, 30).flatMap(row => Object.keys(row || {})))).slice(0, 12).map(key =>
                      <th key={key} className="px-4 py-3 font-medium">{key.replace(/_/g, ' ')}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {rows.map((row, index) => (
                      <tr key={row._id || row.id || index} className="text-gray-300 hover:bg-white/[0.025]">
                        {Array.from(new Set(rows.slice(0, 30).flatMap(item => Object.keys(item || {})))).slice(0, 12).map(key =>
                          <td key={key} className="max-w-64 truncate px-4 py-3" title={display(row[key])}>{display(row[key])}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-sm text-gray-500">
                {error ? 'Data could not be retrieved from the server.' : 'No records available for this section.'}
              </div>
            )}
          </section>

          {data && !rows.length && (
            <details className="rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer text-sm text-gray-300">View raw API response</summary>
              <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap break-all text-xs text-gray-400">{JSON.stringify(data, null, 2)}</pre>
            </details>
          )}
        </>
      )}
    </main>
  );
}
