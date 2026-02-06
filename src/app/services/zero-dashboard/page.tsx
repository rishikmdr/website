
'use client';

import { useState } from 'react';
import { Zap, Loader2, Bell, Send, Slack, ClipboardList } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { injectActionableInsights, InjectActionableInsightsOutput } from '@/ai/flows/inject-actionable-insights';

export default function ZeroDashboardPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InjectActionableInsightsOutput | null>(null);
  const [tool, setTool] = useState<'Slack' | 'Jira'>('Slack');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await injectActionableInsights({
        currentWorkflowState: formData.get('currentWorkflowState') as string,
        relevantDataset: formData.get('relevantDataset') as string,
        workflowTool: tool,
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
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-headline">Action Injection Engine</h1>
            <p className="text-muted-foreground">Stop looking at charts. Start doing work.</p>
          </div>
        </div>

        <div className="grid gap-8">
          <Card className="border-none shadow-xl bg-white overflow-hidden">
            <div className="h-2 bg-accent w-full" />
            <CardHeader>
              <CardTitle className="text-xl">Workflow Context</CardTitle>
              <CardDescription>We convert raw data into a notification for your team.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Destination Tool</Label>
                    <Select value={tool} onValueChange={(v) => setTool(v as any)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Slack">
                          <div className="flex items-center gap-2"><Slack className="h-4 w-4" /> Slack</div>
                        </SelectItem>
                        <SelectItem value="Jira">
                          <div className="flex items-center gap-2"><ClipboardList className="h-4 w-4" /> Jira</div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currentWorkflowState">Current Operations State</Label>
                  <Textarea 
                    id="currentWorkflowState" 
                    name="currentWorkflowState" 
                    placeholder="e.g., We have 5 delivery trucks active, but 2 are reporting low efficiency..." 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="relevantDataset">Telemetry / Real-time Data</Label>
                  <Textarea 
                    id="relevantDataset" 
                    name="relevantDataset" 
                    placeholder="Truck #45: Speed 40mph, Fuel 15%, Location: Warehouse B..." 
                    required 
                  />
                </div>

                <Button type="submit" className="w-full bg-accent text-white hover:bg-accent/90 py-6" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing Insight...</>
                  ) : (
                    <><Send className="mr-2 h-5 w-5" /> Generate Action</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                  <Bell className="h-5 w-5 text-accent" />
                  Live Notification Simulation
                </h2>
              </div>
              
              <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl relative border-4 border-slate-800">
                <div className="absolute top-4 right-8 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-slate-700 p-2 rounded-lg">
                      {tool === 'Slack' ? <Slack className="h-5 w-5 text-white" /> : <ClipboardList className="h-5 w-5 text-white" />}
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bot Output</div>
                      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-blue-400 font-mono text-lg leading-relaxed shadow-inner">
                        {result.actionableInsight}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">AI Reasoning (Strategic)</div>
                    <p className="text-slate-400 text-sm leading-relaxed italic">{result.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
