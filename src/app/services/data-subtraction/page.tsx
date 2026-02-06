'use client';

import { Eraser, Target, CheckCircle2, ArrowLeft, FileText, BarChart3, TrendingDown } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Global', value: 85, noise: 90 },
  { name: 'APAC', value: 12, noise: 92 },
  { name: 'EMEA', value: 78, noise: 88 },
  { name: 'AMER', value: 92, noise: 95 },
];

export default function DataSubtractionPage() {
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
              <Eraser className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-6xl font-black tracking-tighter uppercase italic">Subtraction</h1>
            <p className="text-muted-foreground text-lg font-medium">Extract the Golden Signals. Delete the noise.</p>
          </div>
        </div>

        <div className="grid gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Target className="h-5 w-5" />
                The Subtraction Protocol
              </CardTitle>
              <CardDescription className="text-black/60 font-medium italic">Our core methodology for high-stakes decision environments.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10 space-y-8">
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg font-medium leading-relaxed">
                  Established enterprises are drowning in "Dark Data"—unstructured, redundant, and irrelevant telemetry that masks true operational risks. 
                  <span className="font-black italic underline ml-1">Quasar does not add more charts.</span> We apply a subtraction engine that filters 90% of the noise, isolating the 10% of data that directly correlates to profit and scale.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mt-4">
                  By treating data as a liability rather than an asset, we identify the exact metrics that drive executive outcomes. This protocol eliminates dashboard fatigue and ensures your elite teams are focused only on the "Golden Signals" that define market leadership.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-8 border-t border-black/10 pt-8">
                <div className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Primary Focus</div>
                  <div className="font-bold uppercase italic">Signal Isolation</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Target ROI</div>
                  <div className="font-bold uppercase italic">Immediate Operational Clarity</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-10 animate-reveal pb-20">
            <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-black" />
              Protocol Output Sample
            </h2>
            <div className="grid gap-px bg-black border border-black shadow-2xl">
              <div className="bg-white p-10">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
                      <FileText size={12} /> Input Context: APAC Mobile Conversion Analysis
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40">Executive Summary</div>
                    <p className="text-xl font-bold leading-tight italic uppercase">
                      "Isolated critical checkout friction in the APAC mobile flow. While overall traffic is up 14%, conversion dropped 8% due to a legacy API timeout."
                    </p>
                  </div>
                  <div className="w-full md:w-64 h-48 border border-black/10 p-4">
                    <div className="text-[8px] font-black uppercase tracking-widest mb-4 opacity-40 text-center">Conversion Divergence (Signals Isolated)</div>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <Bar dataKey="value" fill="black" />
                        <Bar dataKey="noise" fill="#e5e5e5" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-px">
                <div className="bg-black text-white p-10">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-white/40">Golden Signals</div>
                  <ul className="space-y-4 text-sm font-medium leading-relaxed opacity-80 list-none p-0">
                    <li className="flex items-start gap-2"><span className="h-1.5 w-1.5 bg-white rounded-full mt-1.5 shrink-0" /> API Latency {'>'} 2.4s (APAC)</li>
                    <li className="flex items-start gap-2"><span className="h-1.5 w-1.5 bg-white rounded-full mt-1.5 shrink-0" /> Checkout Bounce Rate: 62%</li>
                    <li className="flex items-start gap-2"><span className="h-1.5 w-1.5 bg-white rounded-full mt-1.5 shrink-0" /> Mobile Conversion Divergence: -12%</li>
                  </ul>
                </div>
                <div className="bg-white p-10 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40">Strategic Impact</div>
                    <p className="text-2xl font-black tracking-tight italic uppercase">+$1.6M / Monthly Revenue Recovery</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-red-600">
                      <TrendingDown size={12} /> Friction Event Isolated
                    </div>
                  </div>
                  <BarChart3 className="h-12 w-12 opacity-10 self-end" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}