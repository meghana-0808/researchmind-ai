'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/constants';
import Button from '../ui/Button';
import { useAuth } from '@/hooks/useAuth';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    setIsOpen(false);
    await signOut();
    router.push('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled 
        ? 'bg-black/70 backdrop-blur-md border-b border-zinc-900/80 py-4 shadow-lg shadow-black/20' 
        : 'bg-transparent py-5'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="h-5 w-5 text-white stroke-[2]" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-white group-hover:text-zinc-200 transition-colors duration-200">
              ResearchMind <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              // Ensure hash links point back to landing page when on other pages
              const href = link.href.startsWith('#') ? `/${link.href}` : link.href;
              return (
                <a
                  key={link.label}
                  href={href}
                  className="relative text-sm text-zinc-400 hover:text-zinc-200 font-medium transition-colors duration-200 flex items-center gap-2 group/link"
                >
                  {link.label}
                  {link.badge && (
                    <span className="px-2 py-0.5 text-[10px] tracking-wide font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                      {link.badge}
                    </span>
                  )}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-indigo-500 transition-all duration-300 group-hover/link:w-full" />
                </a>
              );
            })}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="secondary" size="sm">
                    Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="secondary" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button variant="primary" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden animate-in fade-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 bg-black border-b border-zinc-900 shadow-xl">
            {NAV_LINKS.map((link) => {
              const href = link.href.startsWith('#') ? `/${link.href}` : link.href;
              return (
                <a
                  key={link.label}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all duration-200"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-2.5 py-0.5 text-[10px] tracking-wide font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
            <div className="pt-4 pb-2 px-3 flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link href="/dashboard" className="w-full" onClick={() => setIsOpen(false)}>
                    <Button variant="secondary" size="md" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  <Button variant="ghost" size="md" className="w-full text-left" onClick={handleLogout}>
                    Log Out
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" className="w-full" onClick={() => setIsOpen(false)}>
                    <Button variant="secondary" size="md" className="w-full">
                      Log In
                    </Button>
                  </Link>
                  <Link href="/signup" className="w-full" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" size="md" className="w-full">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
