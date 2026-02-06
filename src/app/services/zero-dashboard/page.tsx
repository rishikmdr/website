'use client';

import { useState } from 'react';
import { Zap, Loader2, Bell, Send, Slack, ClipboardList, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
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
              <CardTitle className="text-xl font-black uppercase tracking-tight">Workflow Context</CardTitle>
              <CardDescription className="text-black/60 font-medium">Define the telemetry for action generation.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest">Destination Tool</Label>
                    <Select value={tool} onValueChange={(v) => setTool(v as any)}>
                      <SelectTrigger className="rounded-none border-black h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Slack">
                          <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest"><Slack className="h-4 w-4" /> Slack</div>
                        </SelectItem>
                        <SelectItem value="Jira">
                          <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest"><ClipboardList className="h-4 w-4" /> Jira</div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="currentWorkflowState" className="text-[10px] font-black uppercase tracking-widest">Current Operations State</Label>
                  <Textarea 
                    id="currentWorkflowState" 
                    name="currentWorkflowState" 
                    className="rounded-none border-black min-h-[120px] p-4 text-sm"
                    placeholder="e.g., 5 trucks active, 2 reporting low fuel efficiency near Warehouse B..." 
                    required 
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="relevantDataset" className="text-[10px] font-black uppercase tracking-widest">Telemetry / Real-time Data</Label>
                  <Textarea 
                    id="relevantDataset" 
                    name="relevantDataset" 
                    className="rounded-none border-black min-h-[120px] p-4 font-mono text-xs"
                    placeholder="id: 45, spd: 40, fuel: 15%, loc: [40.7, -74.0]..." 
                    required 
                  />
                </div>

                <Button type="submit" className="w-full h-16 rounded-none text-lg font-black uppercase tracking-widest bg-black text-white hover:scale-[1.02] transition-transform" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                  ) : (
                    <><Send className="mr-2 h-5 w-5" /> Generate Action</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-8 animate-reveal pb-20">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40">Action Identified</h2>
              
              <div className="bg-black text-white p-12 shadow-2xl border-l-[16px] border-white/20">
                <div className="flex items-start gap-8 mb-12">
                  <div className="bg-white/10 p-4 rounded-none border border-white/20">
                    {tool === 'Slack' ? <Slack className="h-8 w-8" /> : <ClipboardList className="h-8 w-8" />}
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Direct Injection Payload</div>
                    <div className="text-3xl font-black italic uppercase tracking-tighter leading-none">
                      {result.actionableInsight}
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/10">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-4">Strategic Reasoning</div>
                  <p className="text-lg font-medium italic opacity-80 leading-relaxed">{result.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}