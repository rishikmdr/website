import Link from 'next/link';
import { 
  Eraser, 
  Zap, 
  Archive, 
  ShieldAlert, 
  Mic2, 
  ArrowRight,
  Target,
  Database,
  BarChart3,
  ChevronRight
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const USPs = [
  {
    title: "Data Subtraction",
    description: "We delete 90% of your noise to find the 10% that actually drives profit.",
    icon: Eraser,
    href: "/services/data-subtraction",
    pitch: "The Golden Signal"
  },
  {
    title: "Zero-Dashboard",
    description: "Skip the charts. We inject specific actions directly into your workflow tools.",
    icon: Zap,
    href: "/services/zero-dashboard",
    pitch: "Action Injection"
  },
  {
    title: "Revenue Archaeologist",
    description: "Unearth hidden millions in your archived legacy data archives.",
    icon: Archive,
    href: "/services/revenue-archaeologist",
    pitch: "Dark Data Mining"
  },
  {
    title: "Pre-Mortem Engine",
    description: "Simulate thousands of disaster scenarios before you launch.",
    icon: ShieldAlert,
    href: "/services/pre-mortem",
    pitch: "Failure Prediction"
  },
  {
    title: "Narrative-First",
    description: "Your business health, delivered as a daily 2-minute audio briefing.",
    icon: Mic2,
    href: "/services/narrative-first",
    pitch: "Podcast Analytics"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body selection:bg-black selection:text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-8 border-b">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
        <div className="container relative z-10 mx-auto max-w-5xl text-center space-y-8 animate-reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/10 text-xs font-bold uppercase tracking-widest bg-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
            </span>
            Available Now: v2.0
          </div>
          <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tighter leading-[0.9]">
            OUTCOMES,<br />NOT DASHBOARDS.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Quasar turns raw data into operational certainty. We find revenue, predict failure, and automate your decision making.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="h-16 px-10 rounded-none text-lg font-bold tracking-tight hover:scale-105 transition-transform" asChild>
              <Link href="/services/narrative-first">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-10 rounded-none border-2 text-lg font-bold tracking-tight hover:bg-black hover:text-white transition-all" asChild>
              <Link href="#services">The Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 px-4 sm:px-8 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border shadow-2xl">
          <div className="bg-white p-12 lg:col-span-2 flex flex-col justify-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">Choose Your<br />Outcome</h2>
            <p className="text-muted-foreground max-w-md text-lg">
              Stop managing Big Data. Start using it to drive specific, measurable results.
            </p>
          </div>
          {USPs.map((usp, i) => (
            <Link 
              key={usp.title} 
              href={usp.href} 
              className="group relative bg-white p-10 flex flex-col justify-between hover:bg-black hover:text-white transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <usp.icon size={120} strokeWidth={1} />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-50 group-hover:opacity-100">{usp.pitch}</div>
                <h3 className="text-2xl font-black leading-tight group-hover:translate-x-2 transition-transform">{usp.title}</h3>
                <p className="text-muted-foreground group-hover:text-white/70 transition-colors">
                  {usp.description}
                </p>
              </div>
              <div className="mt-8 flex items-center text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
                Launch Engine <ArrowRight className="ml-1 h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-black text-white py-32 border-y">
        <div className="container mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 animate-reveal">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none italic uppercase">
              "We don't manage data. We subtract it."
            </h2>
            <p className="text-xl text-white/70 leading-relaxed font-medium">
              Established companies are drowning in 'Dark Data'. Our archaeologists unearth millions in legacy archives, while our Zero-Dashboard service keeps teams focused.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {[
                { label: "Noise Reduction", val: "90%", icon: Target },
                { label: "Data Extraction", val: "Dark Data", icon: Database },
                { label: "Workflow Logic", val: "Automated", icon: Zap },
                { label: "Failure Prediction", val: "Predictive", icon: BarChart3 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/40">{item.label}</div>
                    <div className="text-lg font-bold">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square bg-white/5 border border-white/10 p-12 flex flex-col justify-center">
             <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="text-sm font-black uppercase tracking-[0.2em] text-white/40">Status</div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold uppercase">Scanning</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-1 bg-white/20 w-full overflow-hidden">
                  <div className="h-full bg-white w-1/3 animate-[shimmer_2s_infinite]" />
                </div>
                <div className="p-8 bg-white text-black">
                  <div className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-50">Insight Detected</div>
                  <div className="text-xl font-black tracking-tight leading-tight">
                    "Legacy database shows $2.4M in uncollected recurring revenue from 2018-2021. Recommendation: Automated reconciliation."
                  </div>
                  <Button variant="outline" className="mt-6 rounded-none border-2 border-black font-black uppercase text-xs tracking-widest w-full hover:bg-black hover:text-white">
                    Apply Action <ChevronRight size={14} className="ml-1" />
                  </Button>
                </div>
              </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t">
        <div className="container mx-auto px-4 text-center space-y-6">
          <div className="text-4xl font-black tracking-tighter uppercase">Quasar</div>
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-[0.5em]">Minimalist. Precise. Certain.</p>
          <div className="pt-8 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest">
            © 2024 Quasar Analytics. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
