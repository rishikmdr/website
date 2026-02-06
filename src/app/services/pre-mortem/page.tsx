'use client';

import { ShieldAlert, AlertTriangle, ListChecks, ArrowLeft, Target } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const riskData = [
  { name: 'Market', value: 40 },
  { name: 'Ops', value: 30 },
  { name: 'Tech', value: 20 },
  { name: 'Legal', value: 10 },
];

export default function PreMortemPage() {
  const sampleScenarios = [
    {
      title: "Competitor Market Saturation Surge",
      description: "Scenario: Neo-Data launches identical feature 2 weeks before protocol expansion. Impact: 40% drop in early adopter interest.",
      mitigation: "Accelerated soft-launch in Tier 2 markets to secure early feedback loops and defensive market positioning."
    },
    {
      title: "Supply Chain Latency Event",
      description: "Scenario: Critical server hardware delay due to regional port congestion. Impact: 3-month deployment slippage.",
      mitigation: "Immediate pivot to temporary cloud-native redundancy protocol while physical infrastructure stabilizes."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-20 max-w-6xl animate-reveal">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-12 hover:line-through">
          <ArrowLeft size={14} /> Back to Hub
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <div className="bg-black w-12 h-12 flex items-center justify-center">
              <ShieldAlert className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-6xl font-black tracking-tighter uppercase italic">Pre-Mortem</h1>
            <p className="text-muted-foreground text-lg font-medium">Insurance against failure. Predict. Prevent. Prevail.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Target className="h-5 w-5" />
                Disaster Simulation Engine
              </CardTitle>
              <CardDescription className="text-black/60 font-medium italic">Simulating thousands of failures before a single line of code is deployed.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10 space-y-8">
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg font-medium leading-relaxed">
                  Most projects fail not from technical incompetence, but from unexamined assumptions. <span className="font-black italic underline ml-1">The Pre-Mortem Protocol</span> assumes the project has already failed. 
                  We work backward to identify every possible cause and develop defensive mitigation strategies.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed mt-4">
                  By running thousands of disaster scenarios—ranging from market saturation to regional infrastructure collapse—we identify the "blind spots" in your strategic planning. This process yields a robust immunity to market shocks and ensures project success is engineered, not guessed.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 border-t border-black/10 pt-8">
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Simulation Scale</div>
                  <div className="font-bold uppercase italic">Infinite Scenarios</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Outcome</div>
                  <div className="font-bold uppercase italic">Risk Immunity</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div className="flex justify-between items-end">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40">Active Simulation Output (Sample)</h2>
              <div className="w-24 h-24 border border-black/10 p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={riskData} innerRadius={20} outerRadius={35} paddingAngle={5} dataKey="value">
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? 'black' : '#e5e5e5'} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="grid gap-6">
              {sampleScenarios.map((scenario, idx) => (
                <div key={idx} className="bg-black text-white p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] group">
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                    <AlertTriangle className="h-4 w-4" /> Disaster Scenario #{idx + 1}
                  </div>
                  <p className="text-lg font-bold leading-tight italic uppercase mb-8">{scenario.description}</p>
                  
                  <div className="bg-white text-black p-6 border-l-8 border-black">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-3">
                      <ListChecks className="h-4 w-4" /> Mitigation Strategy
                    </div>
                    <p className="text-sm font-medium leading-relaxed uppercase">{scenario.mitigation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}