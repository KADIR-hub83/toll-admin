'use client';
import { LayoutDashboard, Building2, CalendarClock, ShieldCheck, Activity, IndianRupee, Scale, HandCoins, RotateCcw, BellRing, FileBarChart, ClipboardList } from 'lucide-react';
import { Appearance } from '@/components/Premium';
import { Shell } from '@/components/ui';
const has = (u: any, p: string) => u?.role === 'SUPER_ADMIN' || (Array.isArray(u?.permissions) && u.permissions.includes(p));
export default function Layout({ children }: { children: React.ReactNode }) {
  return <><Shell appKey="admin" brand="Toll Control" roles={['SUPER_ADMIN', 'ADMIN']} nav={[
    { href: '/', label: 'Overview', icon: LayoutDashboard },
    { href: '/merchants', label: 'Merchants', icon: Building2, need: u => has(u, 'merchants.view') },
    { href: '/subscriptions', label: 'Subscriptions', icon: CalendarClock, need: u => has(u, 'merchants.view') || has(u, 'subscriptions.manage') },
    { href: '/slip', label: 'Types & slip', icon: LayoutDashboard, need: (u: any) => u.role === 'SUPER_ADMIN' },
    { href: '/admins', label: 'Administrators', icon: ShieldCheck, need: u => u.role === 'SUPER_ADMIN' },
    { href: '/enterprise', label: 'Global Analytics', icon: Activity, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/merchant-financials', label: 'Merchant Financials', icon: IndianRupee, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/reconciliation', label: 'Cash Reconciliation', icon: Scale, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/handovers', label: 'Cash Handovers', icon: HandCoins, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/refunds', label: 'Refund Monitoring', icon: RotateCcw, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/alerts', label: 'Global Alerts', icon: BellRing, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/audit-logs', label: 'Audit & Security', icon: ClipboardList, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/advanced-reports', label: 'Advanced Reports', icon: FileBarChart, need: u => u.role === 'SUPER_ADMIN' || u.role === 'ADMIN' },
    { href: '/enterprise/access-management', label: 'Access Management', icon: ShieldCheck, need: u => u?.role === 'SUPER_ADMIN' },
  ]}>{children}</Shell><Appearance /></>;
}