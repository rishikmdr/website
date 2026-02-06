'use client';

import { useState } from 'react';
import { ShieldAlert, Loader2, AlertTriangle, ListChecks, HelpCircle, Activity, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { simulateProjectFailureScenarios, SimulateProjectFailureScenariosOutput } from '@/ai/flows/simulate-project-failure-scenarios';

export default function PreMortemPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulateProjectFailureScenariosOutput | null>(null);
  const [sims, setSims] = useState(3);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await simulateProjectFailureScenarios({
        projectDescription: formData.get('projectDescription') as string,
        projectGoals: formData.get('projectGoals') as string,
        projectAssumptions: formData.get('projectAssumptions') as string,
        potentialRisks: formData.get('potentialRisks') as string,
        numberSimulations: sims,
      });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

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
              <CardTitle className="text-xl font-black uppercase tracking-tight">Project Specs</CardTitle>
              <CardDescription className="text-black/60 font-medium">Detail your project parameters for the simulation.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="projectDescription" className="text-[10px] font-black uppercase tracking-widest">Project Overview</Label>
                  <Input id="projectDescription" name="projectDescription" placeholder="New market entry for SaaS..." required className="rounded-none border-black h-12" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="projectGoals" className="text-[10px] font-black uppercase tracking-widest">Goals & KPIs</Label>
                  <Input id="projectGoals" name="projectGoals" placeholder="10k users in 6 months..." required className="rounded-none border-black h-12" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="projectAssumptions" className="text-[10px] font-black uppercase tracking-widest">Key Assumptions</Label>
                  <Textarea id="projectAssumptions" name="projectAssumptions" placeholder="Market remains stable, funding is secured..." required className="rounded-none border-black min-h-[100px]" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="potentialRisks" className="text-[10px] font-black uppercase tracking-widest">Initial Concerns</Label>
                  <Textarea id="potentialRisks" name="potentialRisks" placeholder="Competitor might launch early..." required className="rounded-none border-black min-h-[100px]" />
                </div>
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-[10px] font-black uppercase tracking-widest">Intensity ({sims} scenarios)</Label>
                  </div>
                  <Slider 
                    value={[sims]} 
                    onValueChange={(v) => setSims(v[0])} 
                    max={10} 
                    min={1} 
                    step={1} 
                    className="py-4"
                  />
                </div>
                <Button type="submit" className="w-full h-16 rounded-none text-lg font-black uppercase tracking-widest bg-black text-white hover:scale-[1.02] transition-transform" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Running...</>
                  ) : (
                    <><Activity className="mr-2 h-5 w-5" /> Execute Simulation</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {result ? (
              <div className="space-y-6 animate-reveal">
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40 mb-8">Simulation Output</h2>
                <div className="grid gap-6">
                  {result.failureScenarios.map((scenario, idx) => (
                    <div key={idx} className="bg-black text-white p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] group">
                      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                        <AlertTriangle className="h-4 w-4" /> Disaster Scenario #{idx + 1}
                      </div>
                      <p className="text-lg font-bold leading-tight italic uppercase mb-8">{scenario}</p>
                      
                      <div className="bg-white text-black p-6 border-l-8 border-black">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-3">
                          <ListChecks className="h-4 w-4" /> Mitigation Strategy
                        </div>
                        <p className="text-sm font-medium leading-relaxed">{result.mitigationStrategies[idx]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 border-2 border-black border-dashed opacity-20">
                <HelpCircle className="h-16 w-16 mb-6" />
                <div className="text-[10px] font-black uppercase tracking-[0.5em]">System Idle</div>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest">Input project specs to begin disaster modelling</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}