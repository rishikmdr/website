
'use client';

import { useState } from 'react';
import { Mic2, Loader2, Play, Volume2, Info, Headphones, Activity } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { generateDailyBusinessBriefing } from '@/ai/flows/generate-daily-business-briefing';

export default function NarrativeFirstPage() {
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await generateDailyBusinessBriefing({
        keyMetrics: formData.get('keyMetrics') as string,
      });
      setAudioUrl(output.media);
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
          <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
            <Mic2 className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-headline">Narrative-First Generator</h1>
            <p className="text-muted-foreground">Your business health, delivered as a morning briefing.</p>
          </div>
        </div>

        <div className="grid gap-8">
          <Card className="border-none shadow-xl bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-indigo-500" />
                Business Data Context
              </CardTitle>
              <CardDescription>Input the raw facts, we'll turn them into a story.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="keyMetrics">Key Metrics & Significant Events</Label>
                  <Textarea 
                    id="keyMetrics" 
                    name="keyMetrics" 
                    className="min-h-[200px]" 
                    placeholder="e.g., Revenue up 12%, Churn down to 2%. Launched new marketing campaign. Team reports high morale but low bandwidth..." 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 py-6 text-lg" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Recording Briefing...</>
                  ) : (
                    <><Play className="mr-2 h-5 w-5" /> Generate Podcast</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {audioUrl && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
              <Card className="bg-slate-900 border-none shadow-2xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -ml-32 -mb-32 blur-3xl" />
                
                <CardHeader className="px-0 pt-0 text-center relative z-10">
                  <div className="mx-auto w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-indigo-900/50">
                    <Headphones className="h-10 w-10" />
                  </div>
                  <CardTitle className="text-2xl font-bold font-headline mb-2 tracking-tight">Your Daily Briefing</CardTitle>
                  <CardDescription className="text-indigo-300 font-medium">Ready for playback (approx. 1-2 min)</CardDescription>
                </CardHeader>
                
                <CardContent className="px-0 relative z-10">
                  <div className="flex justify-center mb-8">
                    <div className="flex items-end gap-1 h-8">
                      {[1, 0.5, 0.8, 0.4, 1, 0.6, 0.9, 0.3, 0.7].map((h, i) => (
                        <div 
                          key={i} 
                          className="w-2 bg-indigo-500 rounded-t-sm animate-pulse" 
                          style={{ height: `${h * 100}%`, animationDelay: `${i * 100}ms` }} 
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-6">
                    <div className="flex-1">
                      <audio 
                        controls 
                        src={audioUrl} 
                        className="w-full h-10 filter invert hue-rotate-180 opacity-90"
                      />
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-indigo-300">
                      <Volume2 className="h-5 w-5" />
                      <span className="text-xs font-bold uppercase tracking-widest">High Def</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center text-xs text-slate-500 uppercase tracking-[0.2em] font-bold">
                    Generated by Quasar AI · <Activity className="inline h-3 w-3 ml-1" />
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
