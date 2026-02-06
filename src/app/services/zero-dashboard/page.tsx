'use client';

import { Zap, Send, Slack, ArrowLeft, Info, Activity } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const latencyData = [
  { label: 'Dashboard', value: 45 },
  { label: 'Meeting', value: 120 },
  { label: 'Email', value: 60 },
  { label: 'Quasar Injection', value: 2 },
];

export default function ZeroDashboardPage() {
  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-20 max-w-4xl animate-reveal">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-12 hover:line-through">
          <ArrowLeft size={14} /> Back to Hub
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <div className="bg-black w-12 h-12 flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-6xl font-black tracking-tighter uppercase italic">Injection</h1>
            <p className="text-muted-foreground text-lg font-medium">Skip the charts. Inject actions directly into execution tools.</p>
          </div>
        </div>

        <div className="grid gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Info className="h-5 w-5" />
                The Action Injection Framework
              </CardTitle>
              <CardDescription className="text-black/60 font-medium italic">Operational execution without the middleman of interpretation.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10 space-y-8">
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg font-medium leading-relaxed">
                  Dashboards require attention, analysis, and meetings. <span className="font-black italic underline ml-1">Attention is your most expensive resource.</span> 
                  Zero-Dashboard bypasses the visualization layer. We connect directly to your telemetry and inject specific, pre-formatted actions into your existing workflow tools like Slack, Jira, and Linear.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mt-4">
                  Traditional BI tools assume someone is watching the screen. Our Injection Protocol assumes your team is busy executing. By automating the transition from "insight" to "action," we reduce the decision-to-execution latency from hours to seconds.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-black/10 pt-8">
                {[
                  { label: "Execution", val: "Frictionless" },
                  { label: "Latency", val: "Real-time" },
                  { label: "Method", val: "Tool Native" }
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">{item.label}</div>
                    <div className="font-bold uppercase italic text-sm">{item.val}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8 animate-reveal pb-20">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40">Example Action Payload</h2>
            
            <div className="bg-black text-white p-12 shadow-2xl border-l-[16px] border-white/20">
              <div className="flex flex-col md:flex-row items-start gap-12 mb-12">
                <div className="flex-1 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-4 rounded-none border border-white/20">
                      <Slack className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Direct Injection (Slack Ops-Channel)</div>
                  </div>
                  <div className="text-3xl font-black italic uppercase tracking-tighter leading-none">
                    "@Logistics-Team: Warehouse B inventory skew detected. Automated transfer of 500 units SKU-A initiated. Confirm reception in Jira-402."
                  </div>
                </div>
                <div className="w-full md:w-64 h-48 bg-white/5 border border-white/10 p-6 flex flex-col justify-center">
                  <div className="text-[8px] font-black uppercase tracking-widest mb-4 opacity-40 text-center">Action Latency reduction (Minutes)</div>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={latencyData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="label" type="category" hide />
                      <Bar dataKey="value" fill="white" />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 text-[10px] font-black uppercase text-center text-white/60">98% Faster Execution</div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/10 grid md:grid-cols-2 gap-8">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-4">Strategic Reasoning</div>
                  <p className="text-lg font-medium italic opacity-80 leading-relaxed uppercase">
                    Cross-referencing real-time traffic with inventory levels identified a 40% probability of stock-out in the next 12 hours.
                  </p>
                </div>
                <div className="bg-white/5 p-6 border border-white/10 space-y-4">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Context Data</div>
                  <code className="text-xs font-mono opacity-60 block break-all">
                    {"{ 'loc': 'WH-B', 'demand_surge': 1.4, 'stock_level': 12, 'reorder_point': 15 }"}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}