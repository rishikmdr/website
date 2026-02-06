
'use client';

import Link from 'next/link';
import { 
  Eraser, 
  Zap, 
  Archive, 
  ShieldAlert, 
  Mic2, 
  ChevronRight,
  Info
} from 'lucide-react';
import Navigation from '@/components/Navigation';

const protocols = [
  {
    title: "Data Subtraction",
    description: "Isolating the critical 10% of operational data that drives profit while purging irrelevant telemetry noise.",
    icon: Eraser,
    href: "/services/data-subtraction",
    pitch: "The Golden Signal"
  },
  {
    title: "Zero-Dashboard",
    description: "Bypassing the visualization layer to inject specific, pre-formatted actions directly into existing workflow tools.",
    icon: Zap,
    href: "/services/zero-dashboard",
    pitch: "Action Injection"
  },
  {
    title: "Revenue Archaeologist",
    description: "Deep-mining legacy architectures and deprecated databases to recover dormant capital and zombie revenue.",
    icon: Archive,
    href: "/services/revenue-archaeologist",
    pitch: "Dark Data Mining"
  },
  {
    title: "Pre-Mortem Engine",
    description: "Simulating thousands of disaster scenarios back-to-front to engineer immunity into project launches.",
    icon: ShieldAlert,
    href: "/services/pre-mortem",
    pitch: "Failure Prediction"
  },
  {
    title: "Narrative-First",
    description: "Synthesizing complex operational metrics into concise, daily high-fidelity audio briefings for global leadership.",
    icon: Mic2,
    href: "/services/narrative-first",
    pitch: "Podcast Analytics"
  }
];

export default function ServicesDirectoryPage() {
  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 md:py-20 max-w-6xl animate-reveal">
        <div className="mb-12 md:mb-20 space-y-6">
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.5em] text-black/40">
            <Info size={14} /> Operations Protocol Index
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.9]">Protocols &<br />Solutions</h1>
          <p className="text-muted-foreground text-lg md:text-2xl font-medium max-w-2xl">
            Select a protocol to view deep-dive technical blueprints and output samples.
          </p>
        </div>

        <div className="grid gap-px bg-black border border-black shadow-[30px_30px_0px_0px_rgba(0,0,0,0.05)]">
          {protocols.map((protocol, idx) => (
            <Link 
              key={protocol.title} 
              href={protocol.href}
              className="group bg-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 hover:bg-black hover:text-white transition-all duration-500 animate-reveal"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center flex-1">
                <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border-2 border-black group-hover:border-white transition-colors shrink-0">
                  <protocol.icon className="h-8 w-8 md:h-10 md:w-10" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100">{protocol.pitch}</div>
                  <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tight">{protocol.title}</h2>
                  <p className="text-muted-foreground group-hover:text-white/60 text-base md:text-lg max-w-xl leading-snug">
                    {protocol.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">
                Inspect Blueprint <ChevronRight size={16} />
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-20 md:mt-32 py-12 md:py-20 border-t border-black/5 text-center">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.8em] opacity-20 italic px-4">
            Quasar: Minimalist. Precise. Certain.
          </div>
        </footer>
      </main>
    </div>
  );
}
