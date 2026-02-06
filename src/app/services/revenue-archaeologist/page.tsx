
'use client';

import { useState, useRef } from 'react';
import { Archive, Loader2, Coins, Search, History, Lightbulb, ArrowLeft, Upload, FileText } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { surfaceHiddenRevenueOpportunities, SurfaceHiddenRevenueOpportunitiesOutput } from '@/ai/flows/surface-hidden-revenue-opportunities';

export default function RevenueArchaeologistPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SurfaceHiddenRevenueOpportunitiesOutput | null>(null);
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
      const output = await surfaceHiddenRevenueOpportunities({
        datasetDescription: (formData.get('datasetDescription') as string) + (fileContent ? ` \n\nAttached Data:\n${fileContent}` : ''),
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
              <Archive className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-6xl font-black tracking-tighter uppercase italic">Archaeologist</h1>
            <p className="text-muted-foreground text-lg font-medium">Mining the past for lost value. Excavate. Extract. Enrich.</p>
          </div>
        </div>

        <div className="grid gap-12">
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <CardHeader className="border-b-2 border-black pb-8">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <History className="h-5 w-5" />
                    Describe Legacy Archive
                  </CardTitle>
                  <CardDescription className="text-black/60 font-medium">Define parameters or upload log archives.</CardDescription>
                </div>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  className="rounded-none border-black text-[10px] font-black uppercase tracking-widest h-10"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-4 w-4 mr-2" /> Upload Logs
                </Button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload}
                />
              </div>
            </CardHeader>
            <CardContent className="pt-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="datasetDescription" className="text-[10px] font-black uppercase tracking-widest">Dataset Content & Context</Label>
                  <Textarea 
                    id="datasetDescription" 
                    name="datasetDescription" 
                    className="min-h-[200px] rounded-none border-black p-6 text-sm font-medium" 
                    placeholder="e.g., 4TB of raw JSON server logs from 2014-2019..." 
                    required 
                  />
                  {fileContent && (
                    <div className="p-4 bg-black/5 border border-dashed border-black/20 text-[10px] font-black uppercase tracking-widest flex items-center justify-between">
                      <div className="flex items-center gap-2"><FileText size={14} /> Log data attached</div>
                      <button type="button" onClick={() => setFileContent('')} className="hover:underline">Clear</button>
                    </div>
                  )}
                </div>
                <Button type="submit" className="w-full h-16 rounded-none text-lg font-black uppercase tracking-widest bg-black text-white hover:scale-[1.02] transition-transform" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Excavating...</>
                  ) : (
                    <><Search className="mr-2 h-5 w-5" /> Start Excavation</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-10 animate-reveal pb-20">
              <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                <Coins className="h-8 w-8 text-black" />
                Value Discovered
              </h2>
              <div className="bg-black text-white p-12 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Lightbulb size={200} />
                </div>
                <div className="relative z-10 space-y-8">
                  <div className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Excavation Report</div>
                  <div className="prose prose-invert max-w-none text-white text-xl font-bold leading-tight italic uppercase whitespace-pre-wrap">
                    {result.revenueOpportunities}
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
