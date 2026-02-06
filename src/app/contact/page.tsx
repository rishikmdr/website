
'use client';

import { ArrowLeft, Send, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white overflow-x-hidden">
      <Navigation />
      <main className="container mx-auto px-6 py-12 md:py-20 max-w-6xl animate-reveal">
        <Link href="/" className="inline-flex items-center gap-2 text-[10px] md:text-xs font-black uppercase tracking-widest mb-8 md:mb-12 hover:line-through">
          <ArrowLeft size={14} /> System Root
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <div className="space-y-8 md:space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.9]">Initiate<br />Contact</h1>
              <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-md">Reach out to start your data transformation protocol. No dashboards. Just certainty.</p>
            </div>
            
            <div className="space-y-6 md:space-y-8 pt-8 md:pt-12 border-t">
              {[
                { icon: Mail, label: "Encryption", val: "ops@quasar.analytics" },
                { icon: MapPin, label: "Vector", val: "Global / Remote" },
                { icon: Phone, label: "Signal", val: "+1 (555) 000-QUASAR" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 md:gap-6 group">
                  <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-black/10 group-hover:bg-black group-hover:text-white transition-all shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-black/30 mb-1">{item.label}</div>
                    <div className="text-base md:text-lg font-black italic uppercase break-all">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -inset-2 md:-inset-4 border-2 border-black/5 -z-10" />
            <form className="space-y-6 md:space-y-8 bg-white p-8 md:p-12 border-2 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]">
              <div className="space-y-2 md:space-y-3">
                <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest">Full Name</Label>
                <Input id="name" placeholder="John Doe" className="rounded-none border-black h-12 md:h-14 text-base md:text-lg" />
              </div>
              <div className="space-y-2 md:space-y-3">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest">Digital Address</Label>
                <Input id="email" type="email" placeholder="john@company.com" className="rounded-none border-black h-12 md:h-14 text-base md:text-lg" />
              </div>
              <div className="space-y-2 md:space-y-3">
                <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest">Protocol Description</Label>
                <Textarea id="message" placeholder="Describe your data noise..." className="rounded-none border-black min-h-[150px] p-4 text-base md:text-lg" />
              </div>
              <Button className="w-full h-14 md:h-16 rounded-none text-base md:text-lg font-black uppercase tracking-widest bg-black text-white hover:bg-black/90 group">
                Establish Connection <Send className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </main>
      
      <footer className="py-12 md:py-20 border-t mt-12 md:mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.8em] opacity-20 italic px-4">Quasar: Minimalist. Precise. Certain.</div>
        </div>
      </footer>
    </div>
  );
}
