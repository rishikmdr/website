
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
  BarChart3
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const USPs = [
  {
    title: "Data Subtraction",
    description: "We delete 90% of your data to find the 10% that actually drives profit. Silence the noise.",
    icon: Eraser,
    href: "/services/data-subtraction",
    color: "bg-purple-100 text-purple-600",
    pitch: "The Golden Signal"
  },
  {
    title: "Zero-Dashboard",
    description: "Skip the charts. We inject specific actions directly into Slack or Jira so your team knows exactly what to do.",
    icon: Zap,
    href: "/services/zero-dashboard",
    color: "bg-blue-100 text-blue-600",
    pitch: "Action Injection"
  },
  {
    title: "Revenue Archaeologist",
    description: "Unearth hidden millions in your archived legacy data. We mine the past for lost opportunities.",
    icon: Archive,
    href: "/services/revenue-archaeologist",
    color: "bg-amber-100 text-amber-600",
    pitch: "Dark Data Mining"
  },
  {
    title: "Pre-Mortem Engine",
    description: "Simulate thousands of disaster scenarios. We tell you how you'll fail before you even start.",
    icon: ShieldAlert,
    href: "/services/pre-mortem",
    color: "bg-rose-100 text-rose-600",
    pitch: "Failure Prediction"
  },
  {
    title: "Narrative-First",
    description: "Your business health, delivered as a daily 2-minute audio briefing. Analytics for the move.",
    icon: Mic2,
    href: "/services/narrative-first",
    color: "bg-indigo-100 text-indigo-600",
    pitch: "Podcast Analytics"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-8 overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto max-w-5xl text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
            Outcome, Not Dashboards.
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-2xl mx-auto">
            Quasar Analytics turns data noise into operational certainty. We don't just show charts; we find revenue and predict failure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" variant="secondary" asChild className="font-semibold px-8 py-6 text-lg">
              <Link href="/services/narrative-first">Get Your Daily Briefing</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 px-8 py-6 text-lg" asChild>
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 px-4 sm:px-8 container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold font-headline text-primary">Choose Your Outcome</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Stop managing Big Data. Start using it to drive specific results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {USPs.map((usp) => (
            <Link key={usp.title} href={usp.usp === 'Narrative-First' ? '/services/narrative-first' : usp.href} className="group transition-transform hover:-translate-y-1">
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-shadow bg-white">
                <CardHeader className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${usp.color}`}>
                    <usp.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">{usp.pitch}</div>
                    <CardTitle className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {usp.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <CardDescription className="text-base leading-relaxed text-slate-600">
                    {usp.description}
                  </CardDescription>
                  <div className="flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Launch AI Engine <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-50 py-20 border-y">
        <div className="container mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold font-headline text-primary italic">"We don't manage data; we subtract it."</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Established companies are drowning in 'Dark Data'. Our Revenue Archaeologists unearth millions in legacy archives, while our Zero-Dashboard service keeps logistics teams lean and focused.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Target className="text-accent h-5 w-5" />
                <span className="font-semibold">90% Noise Reduction</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="text-accent h-5 w-5" />
                <span className="font-semibold">Dark Data Extraction</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="text-accent h-5 w-5" />
                <span className="font-semibold">Workflow Injection</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="text-accent h-5 w-5" />
                <span className="font-semibold">Predictive Failure</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-primary/10">
            <div className="space-y-4">
              <div className="h-2 w-32 bg-primary/20 rounded-full" />
              <div className="h-10 w-full bg-slate-50 rounded-lg animate-pulse" />
              <div className="h-10 w-full bg-slate-50 rounded-lg animate-pulse delay-75" />
              <div className="h-10 w-3/4 bg-slate-50 rounded-lg animate-pulse delay-150" />
              <div className="pt-4">
                <div className="text-sm font-bold text-primary mb-2 italic">Golden Signal Detected:</div>
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg text-primary text-sm font-medium">
                  "Legacy database shows $2.4M in uncollected recurring revenue from 2018-2021. Recommendation: Automated reconciliation."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t text-center space-y-4">
        <div className="text-2xl font-bold tracking-tight text-primary">Quasar Analytics</div>
        <div className="text-sm text-muted-foreground">© 2024 Quasar Analytics. All rights reserved. Minimalist. Actionable. Precise.</div>
      </footer>
    </div>
  );
}
