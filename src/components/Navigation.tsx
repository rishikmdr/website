
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-xl transition-all">
      <div className="container flex h-20 items-center justify-between px-4 sm:px-8 mx-auto">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-black p-2 transition-transform group-hover:scale-110">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">Quasar</span>
        </Link>
        <div className="flex gap-8 items-center">
          <Link href="/" className="text-xs font-black uppercase tracking-widest hover:line-through transition-all">Home</Link>
          <Link href="/contact" className="text-xs font-black uppercase tracking-widest hover:line-through transition-all">Contact</Link>
          <Link 
            href="/services/narrative-first" 
            className="bg-black text-white px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-black/80 transition-all active:scale-95"
          >
            Get Briefed
          </Link>
        </div>
      </div>
    </nav>
  );
}
