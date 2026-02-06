'use client';

import { Archive, Coins, Search, ArrowLeft, Database, FileText, TrendingUp, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const recoveryData = [
  { month: 'M1', value: 10 },
  { month: 'M2', value: 25 },
  { month: 'M3', value: 45 },
  { month: 'M4', value: 30 },
  { month: 'M5', value: 85 },
  { month: 'M6', value: 120 },
];

export default function RevenueArchaeologistPage() {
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
              <Archive className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-6xl font-black tracking-tighter uppercase italic">Archaeologist</h1>
            <p className="text-muted-foreground text-lg font-medium">Mining the past for lost value. Excavate. Extract. Enrich.</p>
          </div>
        </div>

        <div className="grid gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Database className="h-5 w-5" />
                The Archaeology Protocol
              </CardTitle>
              <CardDescription className="text-black/60 font-medium italic">Uncovering dormant capital buried in legacy architectures.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10 space-y-8">
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg font-medium leading-relaxed">
                  Legacy systems are often considered liabilities. <span className="font-black italic underline ml-1">We see them as unmined quarries.</span> 
                  The Revenue Archaeologist protocol uses proprietary deep-search models to scan historical logs, deprecated billing databases, and abandoned telemetry streams to find patterns of unclaimed revenue.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mt-4">
                  For established enterprises, millions of dollars are often lost in "Zombie" accounts, double-billing discrepancies, or unfulfilled service credits that live in retired infrastructure. Our archaeology engine digs deep into the data bedrock to recover this capital without disrupting current operations.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-8 border-t border-black/10 pt-8">
                <div className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Archive Scan Depth</div>
                  <div className="font-bold uppercase italic">Full History (JSON/SQL/CSV)</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Typical Recovery</div>
                  <div className="font-bold uppercase italic">2-5% of Historical Gross</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-10 animate-reveal pb-20">
            <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
              <Coins className="h-8 w-8 text-black" />
              Found Value Report (Sample)
            </h2>
            <div className="bg-black text-white p-12 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <BarChart2 size={200} />
              </div>
              <div className="relative z-10 space-y-12">
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.5em] text-white/40 mb-6">
                      <Search size={12} /> Dataset: Deprecated Payment Logs (2018-2021)
                    </div>
                    <div className="prose prose-invert max-w-none text-white text-2xl font-bold leading-tight italic uppercase">
                      "Identified $1.4M in dormant recurring revenue credits from 12,000 'Zombie' accounts. Reconciliation protocol is now active."
                    </div>
                  </div>
                  <div className="w-full md:w-72 h-40 bg-white/5 border border-white/10 p-4">
                    <div className="text-[8px] font-black uppercase tracking-widest mb-4 opacity-40 text-center">Extraction Velocity (Cumulative USD)</div>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={recoveryData}>
                        <Line type="stepAfter" dataKey="value" stroke="white" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-12 pt-8 border-t border-white/10">
                  <div className="space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Extraction Source</div>
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-white/60" />
                      <span className="font-bold italic uppercase">Legacy API v1.4 logs</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Growth Vector</div>
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-white/60" />
                      <span className="font-bold italic uppercase">+4.2% LTV Expansion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}