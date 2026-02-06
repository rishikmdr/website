
'use client';

import { useState } from 'react';
import { Eraser, Loader2, Target, Sparkles, CheckCircle2 } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { identifyGoldenSignals, IdentifyGoldenSignalsOutput } from '@/ai/flows/identify-golden-signals';

export default function DataSubtractionPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifyGoldenSignalsOutput | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await identifyGoldenSignals({
        datasetDescription: formData.get('datasetDescription') as string,
        dataSample: formData.get('dataSample') as string,
        businessObjective: formData.get('businessObjective') as string,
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
          <div className="bg-purple-600 p-3 rounded-2xl">
            <Eraser className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-headline">Data Subtraction Engine</h1>
            <p className="text-muted-foreground">Extract the Golden Signals. Delete the noise.</p>
          </div>
        </div>

        <div className="grid gap-8">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Input Complex Dataset
              </CardTitle>
              <CardDescription>Tell us about your data swamp, and we'll find the dry land.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="datasetDescription">Dataset Context</Label>
                  <Input id="datasetDescription" name="datasetDescription" placeholder="e.g., Q3 Global Sales CSV with 50 columns..." required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessObjective">Primary Objective</Label>
                  <Input id="businessObjective" name="businessObjective" placeholder="e.g., Find why retention dropped in Europe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataSample">Data Sample (First few rows or structure)</Label>
                  <Textarea 
                    id="dataSample" 
                    name="dataSample" 
                    className="min-h-[150px] font-mono text-sm" 
                    placeholder="id, date, region, product_id, user_id, session_time, bounce_rate..." 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-primary py-6 text-lg" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Identifying Golden Signals...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Subtraction Process</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                Signals Extracted
              </h2>
              <div className="grid gap-6">
                <Card className="border-l-4 border-l-purple-500 bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Executive Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{result.goldenSignalsSummary}</p>
                  </CardContent>
                </Card>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="bg-slate-900 text-slate-100">
                    <CardHeader>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">Key Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300">{result.keyMetrics}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-accent text-white border-none shadow-lg shadow-accent/20">
                    <CardHeader>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest opacity-90">Potential Impact</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-medium text-lg">{result.potentialImpact}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
