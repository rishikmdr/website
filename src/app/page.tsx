
import Link from 'next/link';
import Image from 'next/image';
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
  ChevronRight,
  User
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

const team = [
  { name: "Julian Vane", role: "Strategic Lead", imageId: "team-1" },
  { name: "Sloane Cross", role: "Engineering VP", imageId: "team-2" },
  { name: "Marcus Thorne", role: "Operations Head", imageId: "team-3" },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const protocolImage = PlaceHolderImages.find(img => img.id === 'protocol-end');

  return (
    <div className="min-h-screen flex flex-col font-body selection:bg-black selection:text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center px-4 sm:px-8 border-b bg-black overflow-hidden">
        {heroImage && (
          <div className="absolute inset-0 opacity-40 grayscale pointer-events-none">
            <Image 
              src={heroImage.imageUrl} 
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          </div>
        )}
        
        <div className="container relative z-10 mx-auto max-w-5xl text-center space-y-10 animate-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none border border-white/20 text-[10px] font-black uppercase tracking-widest bg-white/5 backdrop-blur-md text-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            System Online: v2.0 Precise Output
          </div>
          
          <h1 className="text-6xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.8] uppercase italic">
            Subtract<br />The Noise.
          </h1>
          
          <p className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto font-medium tracking-tight">
            Quasar transforms chaotic data into operational certainty. We don't build dashboards; we deliver the <span className="text-white italic">10% that matters.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Button size="lg" className="h-16 px-12 rounded-none text-lg font-bold tracking-tight bg-white text-black hover:bg-white/90 hover:scale-105 transition-all" asChild>
              <Link href="/services/narrative-first">Get Briefed</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-12 rounded-none border-2 border-white/20 text-white text-lg font-bold tracking-tight hover:bg-white hover:text-black transition-all" asChild>
              <Link href="#services">Our Protocol</Link>
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-pulse">
          <div className="text-[10px] font-black uppercase tracking-[0.5em] text-white">Scroll</div>
          <div className="w-px h-12 bg-white" />
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-32 px-4 sm:px-8 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black border border-black shadow-2xl">
          <div className="bg-white p-16 lg:col-span-2 flex flex-col justify-center space-y-8">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8]">Choose Your<br />Protocol</h2>
            <p className="text-muted-foreground max-w-md text-xl font-medium">
              Precision engineering for executive decision making. Stop managing Big Data; start using it.
            </p>
          </div>
          {USPs.map((usp, i) => (
            <Link 
              key={usp.title} 
              href={usp.href} 
              className="group relative bg-white p-12 flex flex-col justify-between hover:bg-black hover:text-white transition-all duration-700 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                <usp.icon size={140} strokeWidth={0.5} />
              </div>
              <div className="space-y-6 relative z-10">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 opacity-40 group-hover:opacity-100">{usp.pitch}</div>
                <h3 className="text-3xl font-black leading-tight group-hover:translate-x-2 transition-transform italic uppercase">{usp.title}</h3>
                <p className="text-muted-foreground group-hover:text-white/70 transition-colors text-lg leading-snug">
                  {usp.description}
                </p>
              </div>
              <div className="mt-12 flex items-center text-[10px] font-black uppercase tracking-[0.3em] group-hover:gap-6 transition-all">
                Execute Protocol <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Link>
          ))}
          {/* Filling the final grid space with an image */}
          <div className="relative bg-black min-h-[300px]">
            {protocolImage && (
              <Image 
                src={protocolImage.imageUrl} 
                alt={protocolImage.description}
                fill
                className="object-cover grayscale opacity-50"
                data-ai-hint={protocolImage.imageHint}
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-[10px] font-black uppercase tracking-[1em] text-white/40">Certainty</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-4 sm:px-8 border-t bg-white">
        <div className="container mx-auto">
          <div className="mb-20 space-y-4">
            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-black/40">Human Capital</div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">The Architects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black border border-black">
            {team.map((member) => {
              const img = PlaceHolderImages.find(i => i.id === member.imageId);
              return (
                <div key={member.name} className="group relative bg-white aspect-[4/5] overflow-hidden">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={member.name}
                      fill
                      className="object-cover grayscale hover:scale-110 transition-transform duration-1000"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="text-xl font-black uppercase italic">{member.name}</div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">{member.role}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-black text-white py-40 border-y">
        <div className="container mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12 animate-reveal">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none italic uppercase">
              "Clarity is<br />Subtraction."
            </h2>
            <p className="text-2xl text-white/50 leading-relaxed font-medium max-w-xl">
              Established companies are drowning in 'Dark Data'. Our archaeologists unearth millions in legacy archives, while our Zero-Dashboard service keeps your elite teams focused on execution.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8">
              {[
                { label: "Noise Reduction", val: "90%", icon: Target },
                { label: "Data Extraction", val: "Dark Data", icon: Database },
                { label: "Workflow Logic", val: "Automated", icon: Zap },
                { label: "Failure Prediction", val: "Predictive", icon: BarChart3 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-16 h-16 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-1">{item.label}</div>
                    <div className="text-2xl font-black italic uppercase">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square bg-white/5 border border-white/10 p-16 flex flex-col justify-center">
             <div className="space-y-12">
              <div className="flex justify-between items-center border-b border-white/10 pb-6">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Scanning Protocol</div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-white rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-1 bg-white/10 w-full overflow-hidden">
                  <div className="h-full bg-white w-1/3 animate-[shimmer_2s_infinite]" />
                </div>
                <div className="p-10 bg-white text-black shadow-[20px_20px_0px_0px_rgba(255,255,255,0.05)]">
                  <div className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-50">Insight Isolated</div>
                  <div className="text-2xl font-black tracking-tighter leading-tight italic uppercase">
                    "Legacy archive scan identifies $2.4M in dormant recurring revenue. Reconciliation protocol recommended."
                  </div>
                  <Button variant="outline" className="mt-8 h-12 rounded-none border-2 border-black font-black uppercase text-[10px] tracking-widest w-full hover:bg-black hover:text-white transition-all">
                    Apply Action <ChevronRight size={14} className="ml-2" />
                  </Button>
                </div>
              </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 border-t bg-white">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="text-6xl font-black tracking-tighter uppercase italic">Quasar</div>
          <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.8em]">Minimalist. Precise. Certain.</p>
          <div className="pt-16 flex justify-center gap-8 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-[0.3em]">
            <Link href="/contact" className="hover:text-black">Contact</Link>
            <span>© 2024 Quasar Analytics</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
