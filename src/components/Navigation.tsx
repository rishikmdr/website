'use client';

import Link from 'next/link';
import { Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500 ease-in-out border-b",
        isScrolled 
          ? "h-16 bg-white/95 backdrop-blur-md py-0" 
          : "h-24 bg-white py-2"
      )}
    >
      <div className="container flex h-full items-center justify-between px-4 sm:px-8 mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-3 group animate-reveal"
        >
          <div className="bg-black p-2 transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">Quasar</span>
        </Link>
        
        <div className="flex gap-10 items-center">
          <nav className="hidden md:flex gap-8 items-center">
            {[
              { label: 'Home', href: '/' },
              { label: 'Contact', href: '/contact' }
            ].map((item, i) => (
              <Link 
                key={item.label}
                href={item.href} 
                className={cn(
                  "relative text-xs font-black uppercase tracking-widest group transition-all duration-300 animate-reveal",
                  i === 1 ? "delay-100" : ""
                )}
              >
                <span className="relative z-10 group-hover:opacity-70 transition-opacity">{item.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>
          
          <Link 
            href="/services/narrative-first" 
            className="bg-black text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-black/90 transition-all active:scale-95 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 animate-reveal delay-200"
          >
            Get Briefed
          </Link>
        </div>
      </div>
    </nav>
  );
}
