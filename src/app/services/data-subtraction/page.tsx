
'use client';

import { useState, useRef } from 'react';
import { Eraser, Loader2, Target, Sparkles, CheckCircle2, ArrowLeft, Upload, FileText } from 'lucide-react';
import Link from 'next/link';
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
  const [fileContent, setFileContent] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFileContent(event.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await identifyGoldenSignals({
        datasetDescription: formData.get('datasetDescription') as string,
        dataSample: fileContent || (formData.get('dataSample') as string),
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
                Input Complex Dataset
              </CardTitle>
              <CardDescription className="text-black/60 font-medium">Upload a file or paste your data parameters.</CardDescription>
            </CardHeader>
            <CardContent className="pt-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="datasetDescription" className="text-[10px] font-black uppercase tracking-widest">Dataset Context</Label>
                  <Input id="datasetDescription" name="datasetDescription" placeholder="e.g., Global Sales Database (Q3)" required className="rounded-none border-black h-12" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="businessObjective" className="text-[10px] font-black uppercase tracking-widest">Primary Objective</Label>
                  <Input id="businessObjective" name="businessObjective" placeholder="e.g., Identify churn drivers" required className="rounded-none border-black h-12" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="dataSample" className="text-[10px] font-black uppercase tracking-widest">Data Structure / Sample</Label>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      className="rounded-none h-8 border-black text-[10px] font-black uppercase tracking-widest"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-3 w-3 mr-2" /> Upload CSV/JSON
                    </Button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept=".csv,.json,.txt" 
                      onChange={handleFileUpload}
                    />
                  </div>
                  <Textarea 
                    id="dataSample" 
                    name="dataSample" 
                    value={fileContent}
                    onChange={(e) => setFileContent(e.target.value)}
                    className="min-h-[150px] rounded-none border-black font-mono text-xs p-4" 
                    placeholder="id, timestamp, region, category, value..." 
                    required 
                  />
                  {fileContent && (
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-black/40">
                      <FileText className="h-3 w-3" /> Data loaded from file
                    </div>
                  )}
                </div>
                <Button type="submit" className="w-full rounded-none h-16 text-lg font-black uppercase tracking-widest hover:scale-[1.02] transition-transform" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Execute Subtraction</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-10 animate-reveal pb-20">
              <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-black" />
                Signals Found
              </h2>
              <div className="grid gap-1 bg-black border border-black shadow-2xl">
                <div className="bg-white p-10">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-black/40">Executive Summary</div>
                  <p className="text-xl font-bold leading-tight whitespace-pre-wrap">{result.goldenSignalsSummary}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-px">
                  <div className="bg-black text-white p-10">
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-white/40">Key Metrics</div>
                    <p className="text-sm font-medium leading-relaxed opacity-80">{result.keyMetrics}</p>
                  </div>
                  <div className="bg-white p-10">
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-black/40">Impact Forecast</div>
                    <p className="text-2xl font-black tracking-tight italic">{result.potentialImpact}</p>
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
