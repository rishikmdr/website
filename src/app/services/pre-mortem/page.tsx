
'use client';

import { useState } from 'react';
import { ShieldAlert, Loader2, AlertTriangle, ListChecks, HelpCircle, Activity } from 'lucide-react';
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
    <div className="min-h-screen bg-slate-50 font-body">
      <Navigation />
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-rose-600 p-3 rounded-2xl">
            <ShieldAlert className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-headline">Pre-Mortem Simulation Engine</h1>
            <p className="text-muted-foreground">Insurance against stupidity. Predict failure, then prevent it.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <Card className="border-none shadow-lg h-full">
              <CardHeader>
                <CardTitle className="text-xl">Project Specs</CardTitle>
                <CardDescription>Detail your project parameters for the simulation.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="projectDescription">Project Overview</Label>
                    <Input id="projectDescription" name="projectDescription" placeholder="New market entry for SaaS..." required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectGoals">Goals & KPIs</Label>
                    <Input id="projectGoals" name="projectGoals" placeholder="10k users in 6 months..." required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectAssumptions">Key Assumptions</Label>
                    <Textarea id="projectAssumptions" name="projectAssumptions" placeholder="Market remains stable, funding is secured..." required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="potentialRisks">Initial Concerns</Label>
                    <Textarea id="potentialRisks" name="potentialRisks" placeholder="Competitor might launch early..." required />
                  </div>
                  <div className="space-y-4 pt-2">
                    <div className="flex justify-between text-sm">
                      <Label>Intensity ({sims} scenarios)</Label>
                    </div>
                    <Slider 
                      value={[sims]} 
                      onValueChange={(v) => setSims(v[0])} 
                      max={10} 
                      min={1} 
                      step={1} 
                    />
                  </div>
                  <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 mt-4 py-6" disabled={loading}>
                    {loading ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Running Simulations...</>
                    ) : (
                      <><Activity className="mr-2 h-5 w-5" /> Execute Pre-Mortem</>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            {result ? (
              <div className="space-y-6 animate-in fade-in duration-700">
                <div className="grid gap-6">
                  {result.failureScenarios.map((scenario, idx) => (
                    <Card key={idx} className="border-l-4 border-l-rose-500 overflow-hidden shadow-md">
                      <CardHeader className="bg-rose-50/50">
                        <CardTitle className="text-sm font-bold text-rose-800 uppercase flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Disaster Scenario #{idx + 1}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-4">
                        <p className="text-slate-800 font-medium leading-relaxed">{scenario}</p>
                        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase mb-2">
                            <ListChecks className="h-4 w-4" /> Mitigation Strategy
                          </div>
                          <p className="text-emerald-900 text-sm italic">{result.mitigationStrategies[idx]}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-white rounded-xl border border-dashed border-slate-300">
                <div className="bg-slate-100 p-6 rounded-full mb-4">
                  <HelpCircle className="h-12 w-12 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-600 mb-2">No active simulations</h3>
                <p className="text-slate-400 max-w-xs">Fill out the project details to generate potential failure points and mitigation plans.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
