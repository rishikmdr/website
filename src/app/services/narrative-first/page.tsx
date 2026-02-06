'use client';

import { Mic2, Headphones, Activity, ArrowLeft, Volume2, Info } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const spectralData = Array.from({ length: 40 }, (_, i) => ({
  time: i,
  freq: Math.random() * 100 + (Math.sin(i / 5) * 50 + 50),
}));

export default function NarrativeFirstPage() {
  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 md:py-20 max-w-4xl animate-reveal">
        <Link href="/" className="inline-flex items-center gap-2 text-[10px] md:text-xs font-black uppercase tracking-widest mb-8 md:mb-12 hover:line-through">
          <ArrowLeft size={14} /> Hub
        </Link>

        <div className="space-y-4 mb-10 md:mb-16">
          <div className="bg-black w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
            <Mic2 className="h-5 w-5 md:h-6 md:w-6 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic">Narrative</h1>
          <p className="text-muted-foreground text-base md:text-lg font-medium">Business intelligence, delivered as a briefing.</p>
        </div>

        <div className="grid gap-8 md:gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-6 md:pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Info className="h-5 w-5" />
                The Narrative Protocol
              </CardTitle>
              <CardDescription className="text-black/60 font-medium italic">CEO-level intelligence, optimized for the commute.</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 md:pt-10 space-y-8">
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg font-medium leading-relaxed">
                  The C-suite doesn't need more spreadsheets. They need the story behind the data. <span className="font-black italic underline ml-1">Narrative-First</span> converts massive operational datasets into a 2-minute daily audio briefing.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mt-4">
                  Our Narrative Engine prioritizes outliers and strategic shifts, synthesizing them into a natural-language script that is then converted to high-fidelity audio. This ensures executive alignment across global leadership teams without the need for synchronized meetings.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 border-t border-black/10 pt-8">
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Format</div>
                  <div className="font-bold uppercase italic text-sm">2-Minute Audio</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Frequency</div>
                  <div className="font-bold uppercase italic text-sm">Daily / On-Demand</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="animate-reveal pb-20">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40 mb-8">Briefing Preview</h2>
            <Card className="bg-black text-white rounded-none p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
              
              <div className="flex flex-col items-center text-center space-y-6 md:space-y-8 relative z-10">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-white flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] md:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">
                  <Headphones className="h-8 w-8 md:h-10 md:w-10 text-black" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter italic">Sample: Daily Protocol</h2>
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">v1.4 Narrative Engine | Active Session</p>
                </div>
                
                <div className="w-full space-y-6 md:space-y-8">
                  <div className="h-24 md:h-32 w-full opacity-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={spectralData}>
                        <Area type="monotone" dataKey="freq" stroke="#ffffff" fill="white" fillOpacity={0.1} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="bg-white/10 p-6 border border-white/20 flex flex-col items-center gap-6">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white/60">Script Blueprint</div>
                    <p className="text-sm font-mono text-white/80 leading-relaxed max-w-lg">
                      "Good morning. Today's golden signal is a 12% surge in mid-market retention following the Tier 2 loyalty rollout. Logistics churn in Warehouse B is trending high..."
                    </p>
                    <div className="flex items-center gap-4 pt-4">
                      <div className="flex items-center gap-2 opacity-50">
                        <Volume2 className="h-5 w-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">HQ Audio Protocol</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 px-4 leading-relaxed">
                  Proprietary Quasar Audio Protocol <Activity className="inline h-3 w-3 ml-2" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}