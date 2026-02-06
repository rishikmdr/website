
'use client';

import { useState } from 'react';
import { Mic2, Loader2, Play, Volume2, Headphones, Activity, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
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
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 md:py-20 max-w-4xl animate-reveal">
        <Link href="/" className="inline-flex items-center gap-2 text-[10px] md:text-xs font-black uppercase tracking-widest mb-8 md:mb-12 hover:line-through">
          <ArrowLeft size={14} /> Hub
        </Link>

        <div className="space-y-4 mb-10 md:mb-16">
          <div className="bg-black w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
            <Mic2 className="h-5 w-5 md:h-6 md:w-6 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic">Narrative</h1>
          <p className="text-muted-foreground text-base md:text-lg font-medium">Business intelligence, delivered as a briefing.</p>
        </div>

        <div className="grid gap-8 md:gap-12">
          <Card className="rounded-none border-2 border-black">
            <CardHeader className="border-b-2 border-black pb-6 md:pb-8">
              <CardTitle className="text-xl font-black uppercase tracking-tight">Metrics Context</CardTitle>
              <CardDescription className="text-black/60 font-medium">Input raw facts; we'll generate the story.</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 md:pt-10">
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="keyMetrics" className="text-[10px] font-black uppercase tracking-widest">Key Performance Indicators</Label>
                  <Textarea 
                    id="keyMetrics" 
                    name="keyMetrics" 
                    className="min-h-[200px] rounded-none border-black p-4 md:p-6 text-sm" 
                    placeholder="Revenue, churn, campaign performance, team morale..." 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full rounded-none h-14 md:h-16 text-base md:text-lg font-black uppercase tracking-widest hover:bg-black/90" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Recording...</>
                  ) : (
                    <><Play className="mr-2 h-5 w-5" /> Generate Briefing</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {audioUrl && (
            <div className="animate-reveal pb-20">
              <Card className="bg-black text-white rounded-none p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
                
                <div className="flex flex-col items-center text-center space-y-6 md:space-y-8 relative z-10">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] md:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">
                    <Headphones className="h-8 w-8 md:h-10 md:w-10 text-black" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter italic">Briefing Ready</h2>
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">v1.4 Narrative Engine</p>
                  </div>
                  
                  <div className="w-full space-y-6 md:space-y-8">
                    <div className="flex justify-center gap-1 md:gap-1.5 items-end h-10 md:h-12">
                      {[1, 0.4, 0.7, 1, 0.5, 0.9, 0.3, 0.8, 0.6, 1, 0.4, 0.7, 0.3].map((h, i) => (
                        <div 
                          key={i} 
                          className="w-1 md:w-1.5 bg-white/30 rounded-full animate-pulse" 
                          style={{ height: `${h * 100}%`, animationDelay: `${i * 150}ms` }} 
                        />
                      ))}
                    </div>
                    
                    <div className="bg-white/10 p-4 border border-white/20 flex flex-col sm:flex-row items-center gap-4 md:gap-6">
                      <div className="flex-1 w-full">
                        <audio 
                          controls 
                          src={audioUrl} 
                          className="w-full h-10 filter invert grayscale opacity-80"
                        />
                      </div>
                      <div className="hidden sm:flex items-center gap-2 opacity-50">
                        <Volume2 className="h-5 w-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">HQ</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 px-4 leading-relaxed">
                    Proprietary Quasar Audio Protocol <Activity className="inline h-3 w-3 ml-2" />
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
