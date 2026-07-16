'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { User } from '@/types';
import { Session } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  message: string | null;
  signUp: (email: string, password: string, fullName: string) => Promise<{ success: boolean; requiresVerification: boolean }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean }>;
  signOut: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ success: boolean }>;
  resetPassword: (password: string) => Promise<{ success: boolean }>;
  clearMessages: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mapSupabaseUser = (sbUser: any): User => {
  return {
    id: sbUser.id,
    email: sbUser.email || '',
    fullName: sbUser.user_metadata?.fullName || sbUser.user_metadata?.full_name || '',
    avatarUrl: sbUser.user_metadata?.avatarUrl || sbUser.user_metadata?.avatar_url || '',
    createdAt: sbUser.created_at || '',
  };
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const clearMessages = () => {
    setError(null);
    setMessage(null);
  };

  useEffect(() => {
    // Check active session on mount
    const checkSession = async () => {
      try {
        const { data: { session: activeSession }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;

        setSession(activeSession);
        setUser(activeSession?.user ? mapSupabaseUser(activeSession.user) : null);
      } catch (err: any) {
        console.error('Error fetching initial session:', err.message);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, currentSession) => {
      setSession(currentSession);
      setUser(currentSession?.user ? mapSupabaseUser(currentSession.user) : null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    clearMessages();
    setLoading(true);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            fullName,
            full_name: fullName, // backup support
          },
        },
      });

      if (signUpError) throw signUpError;

      // Check if user is created but verification is needed
      const requiresVerification = !data.session;
      if (requiresVerification) {
        setMessage('Registration successful! Please check your email to verify your account.');
      } else {
        setMessage('Registration successful! Logging in...');
      }
      return { success: true, requiresVerification };
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.');
      return { success: false, requiresVerification: false };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    clearMessages();
    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Invalid email or password.');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    clearMessages();
    setLoading(true);
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
      setUser(null);
      setSession(null);
    } catch (err: any) {
      setError(err.message || 'Failed to log out.');
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email: string) => {
    clearMessages();
    setLoading(true);
    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });

      if (resetError) throw resetError;
      setMessage('Password recovery instructions have been sent to your email.');
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Failed to send recovery instructions.');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (password: string) => {
    clearMessages();
    setLoading(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) throw updateError;
      setMessage('Your password has been reset successfully.');
      return { success: true };
    } catch (err: any) {
      setError(err.message || 'Failed to update password.');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        error,
        message,
        signUp,
        signIn,
        signOut,
        forgotPassword,
        resetPassword,
        clearMessages,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
