
'use client';

import { useState } from 'react';
import { Archive, Loader2, Coins, Search, History, Lightbulb } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { surfaceHiddenRevenueOpportunities, SurfaceHiddenRevenueOpportunitiesOutput } from '@/ai/flows/surface-hidden-revenue-opportunities';

export default function RevenueArchaeologistPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SurfaceHiddenRevenueOpportunitiesOutput | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await surfaceHiddenRevenueOpportunities({
        datasetDescription: formData.get('datasetDescription') as string,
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
          <div className="bg-amber-600 p-3 rounded-2xl">
            <Archive className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-headline">Revenue Archaeologist</h1>
            <p className="text-muted-foreground">Mining the past for lost revenue.</p>
          </div>
        </div>

        <div className="grid gap-8">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5 text-amber-600" />
                Describe Legacy Archive
              </CardTitle>
              <CardDescription>Tell us about the "Dark Data" sitting in your servers. Customer logs from 2015? Old CRM exports? Expired contract tables?</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="datasetDescription">Dataset Content & Context</Label>
                  <Textarea 
                    id="datasetDescription" 
                    name="datasetDescription" 
                    className="min-h-[200px]" 
                    placeholder="e.g., We have 4TB of raw JSON server logs from our legacy e-commerce platform between 2014 and 2019. It includes transaction attempts, failed discount codes, and abandoned cart events..." 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 py-6 text-lg" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Excavating Data...</>
                  ) : (
                    <><Search className="mr-2 h-5 w-5" /> Start Excavation</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <div className="space-y-6 animate-in zoom-in-95 duration-500">
              <h2 className="text-2xl font-bold text-amber-700 flex items-center gap-2">
                <Coins className="h-6 w-6" />
                Opportunities Discovered
              </h2>
              <Card className="border-none shadow-xl bg-amber-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-900">
                    <Lightbulb className="h-5 w-5 text-amber-500" />
                    Archaeologist's Report
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-amber max-w-none text-amber-950 leading-relaxed whitespace-pre-wrap">
                    {result.revenueOpportunities}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
