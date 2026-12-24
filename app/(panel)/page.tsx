'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Boxes } from '@/components/Premium';
import { api } from '@/lib/api';
import { Alert, Badge, BarChart, Card, PageHead, RangeBar, Table, money, presetRange, useData } from '@/components/ui';

export default function Overview() {
  const [range, setRange] = useState(presetRange('Today'));
  const { data: d, error } = useData(() => api(`/admin/dashboard?from=${range.from}&to=${range.to}`), [range.from, range.to]);
  return <>
    <PageHead title="Platform overview" sub="Toll turnover is what merchants collected from vehicles. It is separate from subscription income, which is what merchants pay the platform." />
    <RangeBar value={range} onChange={setRange} /><Alert>{error}</Alert>
    {d && <>
      <Boxes items={[
        ['Toll turnover', d.totals.total, '#daily', 'ok', true], ['Cash', d.totals.cash, '#merchants', 'ok', true], ['Non-cash', d.totals.online, '#merchants', 'accent', true], ['Vehicles crossed', d.totals.ok, '#category', 'accent'],
        ['Merchants', d.merchants.total, '/merchants'], ['Active subscriptions', d.merchants.active, '/subscriptions', 'ok'], ['Expired', d.merchants.expired, '/subscriptions', 'warn'], ['Failed', d.totals.failed, '#merchants', 'bad'],
        ['Toll booths', d.booths.active + d.booths.inactive, '/merchants'], ['Employees', d.employees, '/merchants'],
      ]} />
      <div id="daily" className="rise mb-5 grid gap-4 lg:grid-cols-3">
        <Card title="Toll turnover by day" className="lg:col-span-2"><BarChart data={d.daily} /></Card>
        <div id="category"><Card title="By vehicle category"><Table head={['Category', 'Vehicles', 'Amount']} empty="No collections in this range.">{d.byCategory.map((c: any) => <tr key={c.category}><td>{c.category}</td><td className="num">{c.n}</td><td className="num">{money(c.total)}</td></tr>)}</Table></Card></div>
      </div>
      <div id="merchants" className="rise"><Card title="Merchant revenue">
        <Table head={['Merchant', 'Booths', 'Active', 'Vehicles', 'Cash', 'Non-cash', 'Toll turnover', 'Subscription']} empty="No merchants yet.">
          {d.table.map((m: any) => <tr key={m.id}><td><Link href={`/merchants/${m.id}`} className="font-semibold text-accent hover:underline">{m.business_name}</Link></td><td className="num">{m.booths}</td><td className="num">{m.active_booths}</td><td className="num">{m.vehicles}</td><td className="num">{money(m.cash)}</td><td className="num">{money(m.online)}</td><td className="num font-semibold">{money(m.turnover)}</td><td><Badge v={m.subscription_status} /></td></tr>)}
        </Table>
      </Card></div></>}
  </>;
}