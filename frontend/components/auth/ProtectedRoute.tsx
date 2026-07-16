'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles } from 'lucide-react';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      // Store the path the user was trying to access so we can redirect them back after logging in
      const searchParams = new URLSearchParams();
      searchParams.set('redirect', pathname);
      router.replace(`/login?${searchParams.toString()}`);
    }
  }, [isAuthenticated, loading, pathname, router]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-zinc-100">
        <div className="relative flex flex-col items-center gap-4">
          {/* Pulsing glow background */}
          <div className="absolute h-32 w-32 rounded-full bg-indigo-500/10 blur-xl animate-pulse" />
          <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/30 animate-spin [animation-duration:3s]">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <p className="text-sm font-medium tracking-wide text-zinc-400 animate-pulse">
            Verifying your credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  return <>{children}</>;
};

export default ProtectedRoute;
