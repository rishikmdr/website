'use client';

import Link from 'next/link';
import { Zap, Menu, X, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useUser();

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
        "sticky top-0 z-50 w-full transition-all duration-500 ease-in-out border-b bg-white",
        isScrolled 
          ? "h-16 shadow-sm" 
          : "h-20 md:h-24"
      )}
    >
      <div className="container flex h-full items-center justify-between px-6 sm:px-12 mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-3 group animate-reveal z-[60]"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="bg-black p-1.5 md:p-2 transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
            <Zap className="h-4 w-4 md:h-5 md:w-5 text-white" />
          </div>
          <span className="text-xl md:text-2xl font-black tracking-tighter uppercase italic">Quasar</span>
        </Link>
        
        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-[60] p-2 hover:bg-black/5 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={cn(
          "flex gap-6 md:gap-10 items-center transition-all duration-500",
          "fixed inset-0 bg-white flex-col justify-center text-center p-8 md:static md:flex-row md:bg-transparent md:p-0 md:inset-auto",
          isMobileMenuOpen ? "flex opacity-100 pointer-events-auto" : "hidden md:flex"
        )}>
          <nav className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
            {[
              { label: 'Home', href: '/' },
              { label: 'Protocols', href: '/services' },
              { label: 'Contact', href: '/contact' }
            ].map((item, i) => (
              <Link 
                key={item.label}
                href={item.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "relative text-lg md:text-xs font-black uppercase tracking-widest group transition-all duration-300 animate-reveal",
                  i === 1 ? "delay-100" : i === 2 ? "delay-150" : ""
                )}
              >
                <span className="relative z-10 group-hover:opacity-70 transition-opacity">{item.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            {user && (
              <Link 
                href="/admin" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 text-lg md:text-xs font-black uppercase tracking-widest group animate-reveal delay-200"
              >
                <Settings size={14} className="group-hover:rotate-90 transition-transform" /> 
                <span className="group-hover:opacity-70">Admin</span>
              </Link>
            )}
          </nav>
          
          <Link 
            href="/services" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-black text-white px-10 py-4 md:px-8 md:py-3 text-sm md:text-xs font-black uppercase tracking-widest hover:bg-black/90 transition-all active:scale-95 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 animate-reveal delay-300"
          >
            Get Briefed
          </Link>
        </div>
      </div>
    </nav>
  );
}
